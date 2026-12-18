export function resolveVoiceRuntimeConfig(env = {}) {
  const firstNonEmpty = (...values) => values.find((value) => typeof value === "string" && value.trim().length > 0)?.trim();
  const baseUrl = firstNonEmpty(env.CADAS_AUDIO_BASE_URL, env.CADAS_VOICE_STUDIO_URL);
  const token = firstNonEmpty(env.CADAS_AUDIO_TOKEN, env.CADAS_VOICE_STUDIO_TOKEN);
  const deploymentBypass = firstNonEmpty(env.CADAS_AUDIO_VERCEL_BYPASS, env.CADAS_VOICE_STUDIO_BYPASS);
  const issues = [];
  if (!baseUrl) issues.push("VOICE_STUDIO_BASE_URL_MISSING");
  else {
    try {
      const url = new URL(baseUrl);
      if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) issues.push("VOICE_STUDIO_URL_MUST_USE_HTTPS");
      if (url.username || url.password) issues.push("VOICE_STUDIO_URL_MUST_NOT_EMBED_CREDENTIALS");
    } catch { issues.push("VOICE_STUDIO_BASE_URL_INVALID"); }
  }
  if (!token) issues.push("VOICE_STUDIO_TOKEN_MISSING");
  else if (token.length < 32) issues.push("VOICE_STUDIO_TOKEN_TOO_SHORT");
  return {
    ready: issues.length === 0, issues, selectedBaseUrl: baseUrl ?? null,
    tokenConfigured: Boolean(token), deploymentBypassConfigured: Boolean(deploymentBypass),
    voice: firstNonEmpty(env.CADAS_TTS_VOICE) ?? "Charon",
    model: firstNonEmpty(env.CADAS_TTS_MODEL) ?? "gemini-3.8-flash-lite-tts"
  };
}
