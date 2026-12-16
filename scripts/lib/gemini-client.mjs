import { setTimeout as delayTimer, clearTimeout } from "node:timers";

export async function generateGeminiJson({
  apiKey,
  model = "gemini-3.8-flash",
  systemInstruction,
  prompt,
  fetchImpl = fetch,
  timeoutMs = 120_000
}) {
  if (typeof apiKey !== "string" || apiKey.length < 20) throw new Error("GEMINI_API_KEY is missing or invalid.");
  if (!/^[a-z0-9.-]+$/i.test(model)) throw new Error("GEMINI_MODEL_ID is invalid.");
  if (!systemInstruction?.trim() || !prompt?.trim()) throw new Error("Gemini system instruction and prompt are required.");
  const controller = new AbortController();
  const timeout = delayTimer(() => controller.abort(), timeoutMs);
  try {
    let response;
    let payload;
    let attempts = 0;
    const maxAttempts = 5;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      attempts = attempt + 1;
      response = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
        })
      });
      payload = await response.json().catch(() => ({}));
      if (response.ok || response.status !== 503 || attempt === maxAttempts - 1) break;
      const retryAfter = Number(response.headers.get("retry-after"));
      const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(20_000, retryAfter * 1000)
        : Math.min(20_000, 1000 * (2 ** attempt));
      await new Promise((resolve) => delayTimer(resolve, delayMs));
    }
    if (!response.ok) {
      const status = response.status;
      const code = payload?.error?.status ?? payload?.error?.code ?? "GEMINI_API_ERROR";
      const providerMessage = String(payload?.error?.message ?? "").slice(0, 300);
      const error = new Error("Gemini API request failed (" + status + ", " + code + ") after " + attempts + " attempt(s). " + providerMessage + " Do not rotate keys to bypass quota or rate limits.");
      error.status = status;
      error.code = code;
      error.attempts = attempts;
      error.providerMessage = providerMessage;
      throw error;
    }
    const candidate = payload?.candidates?.[0];
    const finishReason = candidate?.finishReason ?? "UNKNOWN";
    if (!candidate || !["STOP", "MAX_TOKENS"].includes(finishReason)) throw new Error("Gemini returned no usable candidate (finish reason: " + finishReason + ").");
    const text = (candidate.content?.parts ?? []).map((part) => part.text ?? "").join("").trim();
    if (!text) throw new Error("Gemini returned an empty structured response.");
    let data;
    try { data = JSON.parse(text); } catch { throw new Error("Gemini response was not valid JSON; no output was saved."); }
    return {
      data,
      model,
      finishReason,
      usage: payload.usageMetadata ?? null,
      responseId: response.headers.get("x-goog-request-id") ?? response.headers.get("x-request-id") ?? null,
      attempts
    };
  } finally {
    clearTimeout(timeout);
  }
}
