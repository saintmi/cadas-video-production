import { productionManifestSchema, type Finding, type ProductionManifest, type ValidationReport } from "./manifest.js";

const blocking = new Set(["P0", "P1", "P2"]);

export function validateManifest(input: unknown): ValidationReport {
  const parsed = productionManifestSchema.safeParse(input);
  if (!parsed.success) {
    return report([{
      code: "MANIFEST_SCHEMA_INVALID",
      severity: "P1",
      message: parsed.error.issues.map((issue) => issue.path.join(".") + ": " + issue.message).join("; ")
    }]);
  }
  return validateProductionManifest(parsed.data);
}

export function validateProductionManifest(manifest: ProductionManifest): ValidationReport {
  const findings: Finding[] = [];
  const scenes = [...manifest.scenes].sort((a, b) => a.startMs - b.startMs);
  const sceneIds = new Set<string>();
  const assetIds = new Set<string>();
  const checkpointIds = new Set<string>();
  const assetsById = new Map(manifest.assets.map((asset) => [asset.id, asset]));
  const ratio = manifest.aspectRatio === "16:9" ? 16 / 9 : manifest.aspectRatio === "9:16" ? 9 / 16 : 1;

  if (Math.abs(manifest.width / manifest.height - ratio) > 0.002) {
    findings.push({ code: "OUTPUT_ASPECT_RATIO_MISMATCH", severity: "P1", message: "Resolusi output tidak sesuai aspect ratio." });
  }

  const academicChecks = new Map(manifest.academicChecks.map((check) => [check.id, check]));
  for (const check of manifest.academicChecks) {
    // Keep academic severity intact. Candidate generation is decoupled from this
    // report; the app-side trial workflow decides who may execute/review it.
    if (check.decision === "rejected") {
      findings.push({ code: "ACADEMIC_CLAIM_REJECTED", severity: "P0", message: "Klaim akademik ditolak reviewer.", evidence: { checkId: check.id, claim: check.claim } });
    } else if (check.decision === "pending") {
      findings.push({ code: "ACADEMIC_CLAIM_UNVERIFIED", severity: "P1", message: "Klaim akademik belum diverifikasi.", evidence: { checkId: check.id } });
    } else if (check.verificationMethod === "human" && !check.reviewerId) {
      findings.push({ code: "ACADEMIC_REVIEWER_MISSING", severity: "P1", message: "Identitas reviewer manusia belum tercatat.", evidence: { checkId: check.id } });
    } else if (check.verificationMethod === "ai_assisted" && !check.reviewerId) {
      findings.push({ code: "AI_REVIEW_REQUIRES_HUMAN_CONFIRMATION", severity: "P1", message: "Hasil pemeriksaan AI belum dikonfirmasi reviewer manusia.", evidence: { checkId: check.id } });
    } else if (!check.evidence?.trim()) {
      findings.push({ code: "ACADEMIC_EVIDENCE_MISSING", severity: "P1", message: "Klaim akademik belum memiliki bukti pemeriksaan.", evidence: { checkId: check.id } });
    }
  }

  for (const asset of manifest.assets) {
    if (assetIds.has(asset.id)) {
      findings.push({ code: "DUPLICATE_ASSET_ID", severity: "P1", message: "ID asset duplikat: " + asset.id });
    }
    assetIds.add(asset.id);
  }

  for (const scene of scenes) {
    if (sceneIds.has(scene.id)) {
      findings.push({ code: "DUPLICATE_SCENE_ID", severity: "P1", message: "ID adegan duplikat.", sceneId: scene.id });
    }
    sceneIds.add(scene.id);
    for (const checkId of scene.academicCheckIds) {
      if (!academicChecks.has(checkId)) {
        findings.push({ code: "SCENE_ACADEMIC_CHECK_MISSING", severity: "P1", message: "Adegan merujuk pemeriksaan akademik yang tidak ditemukan.", sceneId: scene.id, evidence: { checkId } });
      }
    }

    if (scene.checkpoint) {
      const checkpointAt = scene.checkpoint.atMs ?? scene.endMs;
      if (checkpointIds.has(scene.checkpoint.id)) {
        findings.push({ code: "DUPLICATE_CHECKPOINT_ID", severity: "P1", message: "ID checkpoint duplikat.", sceneId: scene.id });
      }
      checkpointIds.add(scene.checkpoint.id);
      if (checkpointAt < scene.startMs || checkpointAt > scene.endMs) {
        findings.push({ code: "CHECKPOINT_OUTSIDE_SCENE", severity: "P1", message: "Checkpoint harus berada di dalam rentang adegan.", sceneId: scene.id, evidence: { checkpointAt, startMs: scene.startMs, endMs: scene.endMs } });
      }
      if (!scene.checkpoint.answerMustRemainHidden) {
        findings.push({ code: "CHECKPOINT_ANSWER_EXPOSURE_RISK", severity: "P1", message: "Jawaban checkpoint tidak boleh disertakan dalam paket siswa.", sceneId: scene.id });
      }
    }

    if (scene.endMs <= scene.startMs) {
      findings.push({ code: "INVALID_SCENE_DURATION", severity: "P1", message: "Waktu akhir harus setelah waktu awal.", sceneId: scene.id });
      continue;
    }

    const durationMs = scene.endMs - scene.startMs;
    const words = countWords(scene.narrationText);
    const estimatedSpeechMs = words / scene.expectedWordsPerMinute * 60_000;
    const estimatedTotalMs = estimatedSpeechMs + scene.pauseMs;

    if (estimatedTotalMs > durationMs) {
      findings.push({
        code: "NARRATION_EXCEEDS_SCENE_SLOT",
        severity: "P1",
        message: "Estimasi narasi dan jeda melampaui slot adegan.",
        sceneId: scene.id,
        evidence: { words, estimatedSpeechMs: Math.round(estimatedSpeechMs), pauseMs: scene.pauseMs, availableMs: durationMs }
      });
    }

    if (scene.visualTemplate && scene.canvaAssetId) {
      findings.push({ code: "SCENE_VISUAL_SOURCE_CONFLICT", severity: "P1", message: "Adegan tidak boleh menggunakan template deterministik dan halaman Canva sekaligus.", sceneId: scene.id });
    }
    if (!scene.visualTemplate && scene.canvaPage === undefined) {
      findings.push({ code: "SCENE_MISSING_CANVA_PAGE", severity: "P1", message: "Adegan belum memiliki halaman Canva atau template visual deterministik.", sceneId: scene.id });
    }
    if (!scene.visualTemplate && !scene.canvaAssetId) {
      findings.push({ code: "SCENE_VISUAL_SOURCE_MISSING", severity: "P1", message: "Adegan belum memiliki asset visual Canva yang immutable.", sceneId: scene.id });
    }

    if (scene.visualTemplate) {
      const templateText = normalizeText(JSON.stringify(scene.visualTemplate));
      const missing = scene.requiredVisualTerms.filter((term) => !templateText.includes(normalizeText(term)));
      if (missing.length) {
        findings.push({ code: "TEMPLATE_REQUIRED_TERMS_MISSING", severity: "P1", message: "Template visual tidak memuat seluruh istilah wajib.", sceneId: scene.id, evidence: { missingTerms: missing.join(", ") } });
      }
    } else if (scene.canvaAssetId) {
      const pageAsset = assetsById.get(scene.canvaAssetId);
      if (!pageAsset || pageAsset.kind !== "canva_page") {
        findings.push({ code: "INVALID_CANVA_ASSET_REFERENCE", severity: "P1", message: "Referensi halaman Canva tidak ditemukan atau jenis asset salah.", sceneId: scene.id });
      } else {
        if (pageAsset.pageNumber !== undefined && scene.canvaPage !== pageAsset.pageNumber) {
          findings.push({ code: "CANVA_PAGE_NUMBER_MISMATCH", severity: "P1", message: "Nomor halaman asset Canva tidak cocok dengan mapping adegan.", sceneId: scene.id });
        }
        if (scene.requiredVisualTerms.length && pageAsset.extractedText !== undefined) {
          const extracted = normalizeText(pageAsset.extractedText);
          const missing = scene.requiredVisualTerms.filter((term) => !extracted.includes(normalizeText(term)));
          if (missing.length) {
            findings.push({
              code: "CANVA_REQUIRED_TERMS_MISSING",
              severity: "P1",
              message: "Teks hasil ekstraksi halaman Canva tidak memuat seluruh istilah wajib.",
              sceneId: scene.id,
              evidence: { missingTerms: missing.join(", ") }
            });
          }
        } else if (scene.requiredVisualTerms.length) {
          findings.push({
            code: "CANVA_TEXT_EXTRACTION_REQUIRED",
            severity: "P2",
            message: "Istilah wajib telah ditentukan, tetapi teks halaman Canva belum diekstrak untuk dibandingkan.",
            sceneId: scene.id,
            requiresHumanReview: true
          });
        }
      }
    } else if (scene.requiredVisualTerms.length) {
      findings.push({
        code: "CANVA_ASSET_SNAPSHOT_REQUIRED",
        severity: "P2",
        message: "Pemeriksaan isi visual memerlukan snapshot asset Canva yang immutable.",
        sceneId: scene.id,
        requiresHumanReview: true
      });
    }

    if (scene.narrationText.trim() && !scene.audioAssetId) {
      findings.push({ code: "SCENE_MISSING_AUDIO_ASSET", severity: "P2", message: "Narasi belum memiliki asset audio.", sceneId: scene.id });
    }

    if (scene.audioAssetId) {
      const audio = assetsById.get(scene.audioAssetId);
      if (!audio || audio.kind !== "audio") {
        findings.push({ code: "UNKNOWN_AUDIO_ASSET", severity: "P1", message: "Audio asset tidak ditemukan atau jenis asset salah.", sceneId: scene.id });
      } else {
        if (audio.durationMs !== undefined && audio.durationMs > durationMs) {
          findings.push({
            code: "AUDIO_EXCEEDS_SCENE_SLOT",
            severity: "P1",
            message: "Durasi audio aktual melampaui slot adegan.",
            sceneId: scene.id,
            evidence: { audioDurationMs: audio.durationMs, availableMs: durationMs }
          });
        }
        if (audio.transcript !== undefined && scene.narrationText.trim()) {
          const coverage = tokenCoverage(scene.narrationText, audio.transcript);
          if (coverage < 0.8) {
            findings.push({
              code: "AUDIO_SCRIPT_MISMATCH",
              severity: "P1",
              message: "Transkrip audio berbeda secara material dari naskah sumber; perlu pemeriksaan pengucapan/transkripsi.",
              sceneId: scene.id,
              evidence: { scriptTokenCoverage: Math.round(coverage * 100) }
            });
          }
        }
      }
    }

    if (scene.checkpoint && !scene.checkpoint.answerMustRemainHidden) {
      findings.push({ code: "CHECKPOINT_ANSWER_POLICY_INVALID", severity: "P0", message: "Jawaban checkpoint tidak boleh disisipkan ke video.", sceneId: scene.id });
    }
    if (scene.checkpoint?.forbiddenAnswerTerms.length) {
      const pageText = scene.visualTemplate ? JSON.stringify(scene.visualTemplate) : scene.canvaAssetId ? assetsById.get(scene.canvaAssetId)?.extractedText ?? "" : "";
      const audioText = scene.audioAssetId ? assetsById.get(scene.audioAssetId)?.transcript ?? "" : "";
      const searchableContent = normalizeText([scene.narrationText, pageText, audioText].join(" "));
      const leakedTerms = scene.checkpoint.forbiddenAnswerTerms.filter((term) => searchableContent.includes(normalizeText(term)));
      if (leakedTerms.length) {
        findings.push({
          code: "CHECKPOINT_ANSWER_LEAK_DETECTED",
          severity: "P0",
          message: "Konten jawaban checkpoint ditemukan dalam narasi, teks slide, atau transkrip audio.",
          sceneId: scene.id,
          evidence: { matchedTerms: leakedTerms.join(", ") }
        });
      }
    }
  }

  for (let index = 1; index < scenes.length; index += 1) {
    const previous = scenes[index - 1];
    const current = scenes[index];
    if (current.startMs < previous.endMs) {
      findings.push({ code: "SCENE_TIME_OVERLAP", severity: "P1", message: "Dua adegan memiliki rentang waktu yang tumpang tindih.", sceneId: current.id });
    }
  }

  if (manifest.targetDurationMs && scenes.length) {
    const finalEnd = Math.max(...scenes.map((scene) => scene.endMs));
    if (Math.abs(finalEnd - manifest.targetDurationMs) > 1000) {
      findings.push({ code: "TARGET_DURATION_MISMATCH", severity: "P2", message: "Durasi scene tidak sesuai target video." });
    }
  }

  return report(findings);
}

function countWords(value: string): number {
  return value.trim() ? value.trim().split(/\s+/u).length : 0;
}

function normalizeText(value: string): string {
  return value.toLocaleLowerCase("id-ID").normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function tokenCoverage(script: string, transcript: string): number {
  const expected = normalizeText(script).split(/\s+/u).filter(Boolean);
  if (!expected.length) return 1;
  const actual = new Set(normalizeText(transcript).split(/\s+/u).filter(Boolean));
  return expected.filter((token) => actual.has(token)).length / expected.length;
}

function report(findings: Finding[]): ValidationReport {
  const summary = {
    p0: findings.filter((finding) => finding.severity === "P0").length,
    p1: findings.filter((finding) => finding.severity === "P1").length,
    p2: findings.filter((finding) => finding.severity === "P2").length,
    p3: findings.filter((finding) => finding.severity === "P3").length
  };
  return {
    status: findings.some((finding) => blocking.has(finding.severity)) ? "FAIL" : findings.length ? "REVIEW" : "PASS",
    findings,
    summary
  };
}
