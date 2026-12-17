import { setTimeout as delayTimer, clearTimeout } from "node:timers";

const MAX_KEY_COUNT = 200;
const QUOTA_STATUSES = new Set(["RESOURCE_EXHAUSTED", "QUOTA_EXCEEDED", "RATE_LIMIT_EXCEEDED"]);
const TRANSIENT_STATUSES = new Set([429, 500, 502, 503, 504]);

function loadKeyPool(env = process.env) {
  if (env.GEMINI_CREDENTIALS_JSON?.trim()) {
    let records;
    try { records = JSON.parse(env.GEMINI_CREDENTIALS_JSON); } catch { throw new Error("GEMINI_CREDENTIALS_JSON must be an array of credential objects."); }
    if (!Array.isArray(records) || records.some((item) => !item || typeof item !== "object" || Array.isArray(item) || typeof item.apiKey !== "string" || item.apiKey.trim().length < 20 || typeof item.projectId !== "string" || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(item.projectId))) throw new Error("GEMINI_CREDENTIALS_JSON entries require apiKey and a valid Google Cloud projectId.");
    const seen = new Map();
    const credentials = records.map((item) => ({ key: item.apiKey.trim(), projectId: item.projectId, accountAlias: typeof item.accountAlias === "string" ? item.accountAlias.slice(0, 80) : null })).filter((item) => {
      const priorProject = seen.get(item.key);
      if (priorProject && priorProject !== item.projectId) throw new Error("The same Gemini credential is mapped to multiple quota projects.");
      if (priorProject) return false;
      seen.set(item.key, item.projectId);
      return true;
    });
    if (!credentials.length || credentials.length > MAX_KEY_COUNT) throw new Error("Gemini credential pool has invalid size.");
    return credentials;
  }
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
    values = env.GEMINI_API_KEYS.split(/[\r\n,;]+/);
  } else if (env.GEMINI_API_KEY?.trim()) {
    values = [env.GEMINI_API_KEY];
  }
  const keys = [...new Set(values.map((value) => value.trim()).filter(Boolean))];
  if (!keys.length) throw new Error("Configure GEMINI_API_KEYS_JSON, GEMINI_API_KEYS, or GEMINI_API_KEY as a server-side secret.");
  if (keys.length > MAX_KEY_COUNT) throw new Error("Gemini key pool exceeds the configured safety maximum of " + MAX_KEY_COUNT + ".");
  if (keys.some((key) => key.length < 20)) throw new Error("Gemini key pool contains an invalid/too-short credential.");
  return keys.map((key) => ({ key, projectId: "unmapped-project", accountAlias: null }));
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

export function createGeminiKeyScheduler({
  keys = loadKeyPool(),
  now = () => Date.now(),
  quotaCooldownMs = 60 * 60 * 1000,
  transientCooldownMs = 15_000
} = {}) {
  const records = keys.map((item) => typeof item === "string" ? { key: item, projectId: "unmapped-project", accountAlias: null } : item);
  const byKey = new Map();
  for (const item of records) {
    const prior = byKey.get(item.key);
    if (prior && prior.projectId !== item.projectId) throw new Error("The same Gemini credential is mapped to multiple quota projects.");
    byKey.set(item.key, item);
  }
  const uniqueKeys = [...byKey.values()];
  if (!uniqueKeys.length || uniqueKeys.some((item) => typeof item.key !== "string" || item.key.length < 20 || typeof item.projectId !== "string" || !item.projectId)) throw new Error("Gemini key pool must contain valid credentials with project IDs.");
  if (uniqueKeys.length > MAX_KEY_COUNT) throw new Error("Gemini key pool exceeds " + MAX_KEY_COUNT + " credentials.");
  const pool = uniqueKeys.map((item, index) => ({ ...item, index, cooldownUntil: 0, disabled: false, inFlight: 0, lastUsedAt: 0 }));
  const projectModelCooldowns = new Map();
  let cursor = 0;

  return {
    get size() { return pool.length; },
    acquire(model = "unknown") {
      const currentTime = now();
      for (let offset = 0; offset < pool.length; offset += 1) {
        const index = (cursor + offset) % pool.length;
        const entry = pool[index];
        const projectModelKey = entry.projectId + "::" + model;
        const projectCooldownUntil = projectModelCooldowns.get(projectModelKey) ?? 0;
        if (!entry.disabled && entry.cooldownUntil <= currentTime && projectCooldownUntil <= currentTime) {
          cursor = (index + 1) % pool.length;
          entry.inFlight += 1;
          entry.lastUsedAt = currentTime;
          let released = false;
          return {
            key: entry.key,
            index: entry.index,
            projectId: entry.projectId,
            accountAlias: entry.accountAlias,
            release({ status, code } = {}) {
              if (released) return;
              released = true;
              entry.inFlight = Math.max(0, entry.inFlight - 1);
              if (status === 401 || status === 403) entry.disabled = true;
              else if (status === 429 || QUOTA_STATUSES.has(code)) {
                const cooldownUntil = now() + quotaCooldownMs;
                const quotaKey = entry.projectId + "::" + model;
                projectModelCooldowns.set(quotaKey, Math.max(projectModelCooldowns.get(quotaKey) ?? 0, cooldownUntil));
              } else if (TRANSIENT_STATUSES.has(status)) {
                entry.cooldownUntil = Math.max(entry.cooldownUntil, now() + transientCooldownMs);
              }
            }
          };
        }
      }
      const eligible = pool.filter((entry) => !entry.disabled);
      const retryAt = eligible.length ? Math.min(...eligible.map((entry) => Math.max(entry.cooldownUntil, projectModelCooldowns.get(entry.projectId + "::" + model) ?? 0))) : null;
      const error = new Error(eligible.length
        ? "All Gemini API keys are cooling down; retry after " + new Date(retryAt).toISOString() + "."
        : "All Gemini API keys are disabled after authentication/authorization failures.");
      error.code = eligible.length ? "GEMINI_KEY_POOL_COOLDOWN" : "GEMINI_KEY_POOL_UNAVAILABLE";
      error.retryAt = retryAt;
      throw error;
    },
    snapshot() {
      return pool.map(({ index, projectId, accountAlias, cooldownUntil, disabled, inFlight, lastUsedAt }) => ({
        index, projectId, accountAlias, cooldownUntil, disabled, inFlight, lastUsedAt
      }));
    }
  };
}

let defaultScheduler;
function getDefaultScheduler() {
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
  scheduler,
  retryTimeouts = true,
  sleep = (ms) => new Promise((resolve) => delayTimer(resolve, ms))
}) {
  if (!/^[a-z0-9.-]+$/i.test(model)) throw new Error("GEMINI_MODEL_ID is invalid.");
  if (!systemInstruction?.trim() || !prompt?.trim()) throw new Error("Gemini system instruction and prompt are required.");
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 20) throw new Error("maxAttempts must be an integer from 1 to 20.");
  if (apiKey !== undefined && (typeof apiKey !== "string" || apiKey.length < 20)) throw new Error("apiKey is invalid.");
  const keyScheduler = apiKey ? null : (scheduler ?? getDefaultScheduler());
  let attempts = 0;
  let lastError;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      attempts += 1;
      const lease = apiKey
        ? { key: apiKey, index: 0, projectId: "explicit-single-key", accountAlias: null, release() {} }
        : keyScheduler.acquire(model);
      const controller = new AbortController();
      const timeout = delayTimer(() => controller.abort(), timeoutMs);
      try {
        const response = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": lease.key },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
          })
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          const error = buildProviderError(response, payload, attempts);
          lease.release({ status: error.status, code: error.code });
          lastError = error;
          if (error.status === 401 || error.status === 403) continue;
          if (error.status === 429 || QUOTA_STATUSES.has(error.code)) {
            if (apiKey) {
              error.message += " Do not rotate keys to bypass provider quota; wait for the documented reset or use the configured project-aware scheduler.";
              throw error;
            }
            if (attempt < maxAttempts - 1) {
              await sleep(safeRetryDelay(response, attempt));
              continue;
            }
          }
          if (TRANSIENT_STATUSES.has(error.status) && attempt < maxAttempts - 1) {
            await sleep(safeRetryDelay(response, attempt));
            continue;
          }
          throw error;
        }
        lease.release();
        const responseId = response.headers.get("x-goog-request-id") ?? response.headers.get("x-request-id") ?? null;
        const responseUsage = payload?.usageMetadata ?? null;
        const attachUsage = (message, code) => {
          const error = new Error(message);
          error.code = code;
          error.providerResponseReceived = true;
          error.usage = responseUsage;
          error.responseId = responseId;
          error.model = model;
          error.attempts = attempts;
          error.keySlot = lease.index + 1;
          error.quotaProjectId = lease.projectId;
          error.accountAlias = lease.accountAlias;
          throw error;
        };
        const candidate = payload?.candidates?.[0];
        const finishReason = candidate?.finishReason ?? "UNKNOWN";
        if (!candidate || !["STOP", "MAX_TOKENS"].includes(finishReason)) {
          attachUsage("Gemini returned no usable candidate (finish reason: " + finishReason + ").", "GEMINI_RESPONSE_NO_USABLE_CANDIDATE");
        }
        const responseText = (candidate.content?.parts ?? []).map((part) => part.text ?? "").join("").trim();
        if (!responseText) attachUsage("Gemini returned an empty structured response.", "GEMINI_RESPONSE_EMPTY");
        let data;
        try { data = JSON.parse(responseText); }
        catch { attachUsage("Gemini response was not valid JSON; no output was saved.", "GEMINI_RESPONSE_INVALID_JSON"); }
        return {
          data,
          model,
          finishReason,
          usage: responseUsage,
          responseId,
          attempts,
          keySlot: lease.index + 1,
          quotaProjectId: lease.projectId,
          accountAlias: lease.accountAlias
        };
      } catch (error) {
        lease.release();
        if (error?.name === "AbortError") {
          lastError = new Error("Gemini request timed out after " + timeoutMs + "ms.");
          lastError.code = "GEMINI_REQUEST_TIMEOUT";
          lastError.attempts = attempts;
          lastError.requestMayHaveBeenAccepted = true;
          if (retryTimeouts && attempt < maxAttempts - 1) {
            await sleep(Math.min(30_000, 1000 * (2 ** Math.min(attempt, 5))));
            continue;
          }
          throw lastError;
        }
        if (!error?.status && !error?.providerResponseReceived) {
          const transportError = new Error("Gemini request transport failed after dispatch; provider may have accepted or billed it: " + String(error?.message ?? error).slice(0, 250));
          transportError.code = "GEMINI_TRANSPORT_UNKNOWN";
          transportError.attempts = attempts;
          transportError.requestMayHaveBeenAccepted = true;
          throw transportError;
        }
        throw error;
      } finally {
        clearTimeout(timeout);
      }
    }
    throw lastError ?? new Error("No eligible Gemini API key remains.");
}
