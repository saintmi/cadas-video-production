function acknowledgedOffset(response, totalBytes) {
  const range = response.headers.get("range");
  if (!range) return 0;
  const match = /^bytes=0-(\\d+)$/i.exec(range.trim());
  if (!match) throw new Error("YouTube returned an invalid resumable upload range.");
  const offset = Number(match[1]) + 1;
  if (!Number.isSafeInteger(offset) || offset < 0 || offset > totalBytes) throw new Error("YouTube acknowledged an invalid upload offset.");
  return offset;
}

async function readCompletion(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.id) throw new Error("YouTube resumable upload did not return a completed video resource.");
  return body;
}

/**
 * Uploads in bounded chunks and reconciles acknowledged bytes after a transient
 * failure. The upload URL is a bearer-like secret and must never be logged.
 */
export async function uploadResumableYouTubeVideo({
  uploadUrl,
  video,
  fetcher = fetch,
  chunkSize = 8 * 1024 * 1024,
  maxRecoveryAttempts = 4,
  initialOffset = 0,
  reconcileBeforeUpload = false,
  onAcknowledged = async () => {}
}) {
  const url = new URL(uploadUrl);
  if (url.protocol !== "https:" || !/(^|\\.)googleapis\\.com$/i.test(url.hostname)) {
    throw new Error("YouTube resumable upload URL must be HTTPS on a Google API host.");
  }
  if (!Buffer.isBuffer(video) || video.length === 0) throw new Error("A non-empty MP4 buffer is required.");
  if (!Number.isSafeInteger(chunkSize) || chunkSize < 256 * 1024 || !Number.isInteger(maxRecoveryAttempts) || maxRecoveryAttempts < 0 || maxRecoveryAttempts > 10) {
    throw new Error("Invalid resumable upload chunk or recovery configuration.");
  }
  const total = video.length;
  if (!Number.isSafeInteger(initialOffset) || initialOffset < 0 || initialOffset > total) throw new Error("Invalid initial resumable upload offset.");
  let offset = initialOffset;
  let recoveryAttempts = 0;

  const reconcile = async () => {
    const status = await fetcher(uploadUrl, {
      method: "PUT",
      headers: { "content-length": "0", "content-range": "bytes */" + total }
    });
    if (status.status === 308) return { offset: acknowledgedOffset(status, total), completed: null };
    if (status.status === 200 || status.status === 201) return { offset: total, completed: await readCompletion(status) };
    throw new Error("YouTube upload session could not be reconciled (HTTP " + status.status + ").");
  };

  if (reconcileBeforeUpload) {
    const recovered = await reconcile();
    if (recovered.completed) return recovered.completed;
    offset = recovered.offset;
    await onAcknowledged(offset);
  }

  while (offset < total) {
    const endExclusive = Math.min(offset + chunkSize, total);
    const chunk = video.subarray(offset, endExclusive);
    let response;
    try {
      response = await fetcher(uploadUrl, {
        method: "PUT",
        headers: {
          "content-type": "video/mp4",
          "content-length": String(chunk.length),
          "content-range": "bytes " + offset + "-" + (endExclusive - 1) + "/" + total
        },
        body: chunk
      });
    } catch {
      if (recoveryAttempts++ >= maxRecoveryAttempts) throw new Error("YouTube upload interrupted and recovery attempts were exhausted.");
      const recovered = await reconcile();
      if (recovered.completed) return recovered.completed;
      if (recovered.offset < offset || recovered.offset > endExclusive) throw new Error("YouTube upload reconciliation returned an unexpected byte offset.");
      offset = recovered.offset;
      await onAcknowledged(offset);
      continue;
    }

    if (response.status === 308) {
      const nextOffset = acknowledgedOffset(response, total);
      if (nextOffset < offset || nextOffset > endExclusive) throw new Error("YouTube acknowledged an unexpected chunk boundary.");
      if (nextOffset === offset) {
        if (recoveryAttempts++ >= maxRecoveryAttempts) throw new Error("YouTube did not acknowledge upload progress.");
      } else {
        recoveryAttempts = 0;
        offset = nextOffset;
        await onAcknowledged(offset);
      }
      continue;
    }
    if (response.status === 200 || response.status === 201) {
      const completed = await readCompletion(response);
      await onAcknowledged(total);
      return completed;
    }
    if (response.status >= 500 && recoveryAttempts < maxRecoveryAttempts) {
      recoveryAttempts++;
      const recovered = await reconcile();
      if (recovered.completed) return recovered.completed;
      if (recovered.offset < offset || recovered.offset > endExclusive) throw new Error("YouTube upload reconciliation returned an unexpected byte offset.");
      offset = recovered.offset;
      await onAcknowledged(offset);
      continue;
    }
    throw new Error("YouTube resumable upload failed (HTTP " + response.status + ").");
  }
  throw new Error("YouTube upload reached the end of the file without a confirmed video resource.");
}
