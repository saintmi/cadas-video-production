import { setTimeout as delayTimer, clearTimeout } from "node:timers";

const MAX_KEY_COUNT = 200;
const QUOTA_STATUSES = new Set(["RESOURCE_EXHAUSTED", "QUOTA_EXCEEDED", "RATE_LIMIT_EXCEEDED"]);
const TRANSIENT_STATUSES = new Set([429, 500, 502, 503, 504]);

function loadKeyPool(env = process.env) {
  // Support either a JSON array or comma/newline-separated secret. Keep the
  // legacy single-key variable for a one-key deployment.
  let values = [];
  if (env.GEMINI_API_KEYS_JSON?.trim()) {
    let parsed;
    try { parsed = JSON.parse(env.GEMINI_API_KEYS_JSON); }
    catch { throw new Error("GEMINI_API_KEYS_JSON must be a JSON array of strings."); }
    if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== "string")) {
      throw new Error("GEMINI_API_KEYS_JSON must be a JSON array of strings.");
    }
    values = parsed;
  } else if (env.GEMINI_API_KEYS?.trim()) {
    values = env.GEMINI_API_KEYS.split(/[\\r\\n,;]+/);
  } else if (env.GEMINI_API_KEY?.trim()) {
    values = [env.GEMINI_API_KEY];
  }
  const keys = [...new Set(values.map((value) => value.trim()).filter(Boolean))];
  if (!keys.length) throw new Error("Configure GEMINI_API_KEYS_JSON, GEMINI_API_KEYS, or GEMINI_API_KEY as a server-side secret.");
  if (keys.length > MAX_KEY_COUNT) throw new Error("Gemini key pool exceeds the configured safety maximum of " + MAX_KEY_COUNT + ".");
  if (keys.some((key) => key.length < 20)) throw new Error("Gemini key pool contains an invalid/too-short credential.");
  return keys;
}

function createPool(keys, now = Date.now()) {
  return keys.map((key, index) => ({ key, index, cooldownUntil: now, disabled: false, inFlight: 0, lastUsedAt: 0 }));
}

function chooseNextKey(pool, cursor, now = Date.now()) {
  if (!pool.length) throw new Error("Gemini key pool is empty.");
  for (let offset = 0; offset < pool.length; offset += 1) {
    const index = (cursor + offset) % pool.length;
    const entry = pool[index];
    if (!entry.disabled && entry.cooldownUntil <= now) {
      return { entry, nextCursor: (index + 1) % pool.length };
    }
  }
  return { entry: null, nextCursor: cursor };
}

function safeRetryDelay(response, attempt) {
  const header = Number(response?.headers?.get?.("retry-after"));
  if (Number.isFinite(header) && header > 0) return Math.min(60_000, header * 1000);
  return Math.min(30_000, 1000 * (2 ** Math.min(attempt, 5)));
}

function buildProviderError(response, payload, attempts) {
  const status = response.status;
  const code = payload?.error?.status ?? payload?.error?.code ?? "GEMINI_API_ERROR";
  const providerMessage = String(payload?.error?.message ?? "").slice(0, 300);
  const error = new Error("Gemini API request failed (" + status + ", " + code + ") after " + attempts + " attempt(s). " + providerMessage);
  error.status = status;
  error.code = code;
  error.attempts = attempts;
  error.providerMessage = providerMessage;
  return error;
}

/**
 * Selects keys round-robin and applies per-key cooldown for quota/rate failures.
 * This distributes legitimate workloads; it does not increase project quota or
 * bypass Google limits. State is process-local; multi-worker deployments should
 * move the same scheduler state/leases into the durable shared control plane.
 */
export function createGeminiKeyScheduler({
  keys = loadKeyPool(),
  now = () => Date.now(),
  quotaCooldownMs = 60 * 60 * 1000,
  transientCooldownMs = 15_000
} = {}) {
  if (!Array.isArray(keys) || keys.length === 0) throw new Error("At least one Gemini API key is required.");
  const pool = createPool([...new Set(keys)]);
  let cursor = 0;

  return {
    get size() { return pool.length; },
    acquire() {
      const selected = chooseNextKey(pool, cursor, now());
      cursor = selected.nextCursor;
      if (!selected.entry) {
        const retryAt = Math.min(...pool.filter((entry) => !entry.disabled).map((entry) => entry.cooldownUntil));
        const error = new Error("All Gemini keys are cooling down or unavailable; retry after " + new Date(retryAt).toISOString() + ".");
        error.code = "GEMINI_KEY_POOL_COOLDOWN";
        error.retryAt = retryAt;
        throw error;
      }
      selected.entry.inFlight += 1;
      selected.entry.lastUsedAt = now();
      let released = false;
      return {
        key: selected.entry.key,
        index: selected.entry.index,
        release({ status, code } = {}) {
          if (released) return;
          released = true;
          selected.entry.inFlight = Math.max(0, selected.entry.inFlight - 1);
          if (status === 401 || status === 403) selected.entry.disabled = true;
          else if (status === 429 || QUOTA_STATUSES.has(code)) selected.entry.cooldownUntil = Math.max(selected.entry.cooldownUntil, now() + quotaCooldownMs);
          else if (TRANSIENT_STATUSES.has(status)) selected.entry.cooldownUntil = Math.max(selected.entry.cooldownUntil, now() + transientCooldownMs);
        }
      };
    },
    snapshot() {
      return pool.map(({ index, cooldownUntil, disabled, inFlight, lastUsedAt }) => ({
        index, cooldownUntil, disabled, inFlight, lastUsedAt
      }));
    }
  };
}

let defaultScheduler;
function getDefaultScheduler() {
  // Lazy initialization lets tests and callers inject a scheduler without
  // reading process secrets at module-import time.
  defaultScheduler ??= createGeminiKeyScheduler();
  return defaultScheduler;
}

export async function generateGeminiJson({
  apiKey,
  model = "gemini-3.8-flash",
  systemInstruction,
  prompt,
  fetchImpl = fetch,
  timeoutMs = 120_000,
  maxAttempts = 8,
  scheduler = apiKey ? null : getDefaultScheduler(),
  sleep = (ms) => new Promise((resolve) => delayTimer(resolve, ms))
}) {
  if (!/^[a-z0-9.-]+$/i.test(model)) throw new Error("GEMINI_MODEL_ID is invalid.");
  if (!systemInstruction?.trim() || !prompt?.trim()) throw new Error("Gemini system instruction and prompt are required.");
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 20) throw new Error("maxAttempts must be an integer from 1 to 20.");
  if (apiKey !== undefined && (typeof apiKey !== "string" || apiKey.length < 20)) throw new Error("apiKey is invalid.");
  const controller = new AbortController();
  const timeout = delayTimer(() => controller.abort(), timeoutMs);
  let attempts = 0;
  let lastError;
  try {
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      attempts += 1;
      const lease = apiKey ? { key: apiKey, index: 0, release() {} } : scheduler.acquire();
      let response;
      let payload = {};
      try {
        response = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": lease.key },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
          })
        });
        payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          const error = buildProviderError(response, payload, attempts);
          lease.release({ status: error.status, code: error.code });
          lastError = error;
          // Credentials rejected by auth are disabled. Quota/rate and transient
          // errors cause a different eligible key to be selected, with no
          // unbounded loops and no logging of any credential material.
          if (error.status === 401 || error.status === 403) continue;
          if (error.status === 429 || QUOTA_STATUSES.has(error.code) || TRANSIENT_STATUSES.has(error.status)) {
            if (attempt < maxAttempts - 1) {
              await sleep(safeRetryDelay(response, attempt));
              continue;
            }
          }
          throw error;
        }
        lease.release();
        const candidate = payload?.candidates?.[0];
        const finishReason = candidate?.finishReason ?? "UNKNOWN";
        if (!candidate || !["STOP", "MAX_TOKENS"].includes(finishReason)) {
          throw new Error("Gemini returned no usable candidate (finish reason: " + finishReason + ").");
        }
        const text = (candidate.content?.parts ?? []).map((part) => part.text ?? "").join("").trim();
        if (!text) throw new Error("Gemini returned an empty structured response.");
        let data;
        try { data = JSON.parse(text); }
        catch { throw new Error("Gemini response was not valid JSON; no output was saved."); }
        return {
          data,
          model,
          finishReason,
          usage: payload.usageMetadata ?? null,
          responseId: response.headers.get("x-goog-request-id") ?? response.headers.get("x-request-id") ?? null,
          attempts,
          keySlot: lease.index + 1
        };
      } catch (error) {
        // A lease is idempotently releasable; do not cool a key for schema,
        // network or application errors unless provider status indicated it.
        lease.release();
        if (error?.name === "AbortError") throw new Error("Gemini request timed out after " + timeoutMs + "ms.");
        if (error?.status) throw error;
        throw error;
      }
    }
    throw lastError ?? new Error("No eligible Gemini API key remains.");
  } finally {
    clearTimeout(timeout);
  }
}
