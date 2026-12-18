import { describe, expect, it } from "vitest";
import { resolveVoiceRuntimeConfig } from "./voice-runtime-config.mjs";
describe("Voice runtime configuration preflight", () => {
  it("accepts the pipeline-specific credential pair without exposing the token", () => {
    const secret = "x".repeat(48);
    const result = resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "https://voice.example.com", CADAS_AUDIO_TOKEN: secret });
    expect(result.ready).toBe(true);
    expect(result.tokenConfigured).toBe(true);
    expect(JSON.stringify(result)).not.toContain(secret);
  });
  it("falls back to legacy variables when pipeline variables are blank", () => {
    const result = resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "", CADAS_AUDIO_TOKEN: " ", CADAS_VOICE_STUDIO_URL: "https://voice.example.com", CADAS_VOICE_STUDIO_TOKEN: "y".repeat(48) });
    expect(result.ready).toBe(true);
    expect(result.selectedBaseUrl).toBe("https://voice.example.com");
  });
  it("rejects missing and short tokens", () => {
    expect(resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "https://voice.example.com" }).issues).toContain("VOICE_STUDIO_TOKEN_MISSING");
    expect(resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "https://voice.example.com", CADAS_AUDIO_TOKEN: "short" }).issues).toContain("VOICE_STUDIO_TOKEN_TOO_SHORT");
  });
  it("rejects insecure remote endpoints and embedded URL credentials", () => {
    expect(resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "http://voice.example.com", CADAS_AUDIO_TOKEN: "z".repeat(40) }).issues).toContain("VOICE_STUDIO_URL_MUST_USE_HTTPS");
    expect(resolveVoiceRuntimeConfig({ CADAS_AUDIO_BASE_URL: "https://user:pass@voice.example.com", CADAS_AUDIO_TOKEN: "z".repeat(40) }).issues).toContain("VOICE_STUDIO_URL_MUST_NOT_EMBED_CREDENTIALS");
  });
  it("defaults to Charon and the pinned TTS model", () => {
    const result = resolveVoiceRuntimeConfig({});
    expect(result.voice).toBe("Charon");
    expect(result.model).toBe("gemini-3.8-flash-lite-tts");
  });
});
