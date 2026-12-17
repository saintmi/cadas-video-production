import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [scriptArgument, wavArgument, manifestArgument] = process.argv.slice(2);
// Prefer the pipeline-specific names, while remaining compatible with the already-configured CADAS app-to-Voice-Studio names.
const baseUrl = process.env.CADAS_AUDIO_BASE_URL ?? process.env.CADAS_VOICE_STUDIO_URL;
const token = process.env.CADAS_AUDIO_TOKEN ?? process.env.CADAS_VOICE_STUDIO_TOKEN;
// Voice Studio deployments protected by Vercel Deployment Protection also require its bypass secret.
const deploymentBypass = process.env.CADAS_AUDIO_VERCEL_BYPASS ?? process.env.CADAS_VOICE_STUDIO_BYPASS;
if (!baseUrl || !token || token.length < 32) throw new Error("Set CADAS_AUDIO_BASE_URL/CADAS_AUDIO_TOKEN or the existing CADAS_VOICE_STUDIO_URL/CADAS_VOICE_STUDIO_TOKEN pair (token must be 32+ characters).");
if (!scriptArgument || !wavArgument) throw new Error("Usage: node scripts/generate-narration.mjs <narration.txt> <output.wav> [asset-manifest.json]");
const narrationPath = path.resolve(scriptArgument);
const wavPath = path.resolve(wavArgument);
const manifestPath = path.resolve(manifestArgument ?? wavPath.replace(/\.wav$/i, ".asset.json"));
const narration = (await readFile(narrationPath, "utf8")).trim();
const credentialSlot = process.env.CADAS_TTS_CREDENTIAL_SLOT == null ? undefined : Number(process.env.CADAS_TTS_CREDENTIAL_SLOT);
if (credentialSlot !== undefined && (!Number.isInteger(credentialSlot) || credentialSlot < 1 || credentialSlot > 152)) throw new Error("CADAS_TTS_CREDENTIAL_SLOT must be an integer from 1 to 152.");
if (narration.length < 80) throw new Error("Narration is too short; provide the reviewed full lesson script.");
const response = await fetch(new URL("/api/tts", baseUrl), {
  method: "POST",
  headers: { "content-type": "application/json", "x-cadas-automation-token": token, ...(deploymentBypass ? { "x-vercel-protection-bypass": deploymentBypass } : {}) },
  body: JSON.stringify({ text: narration, voice: process.env.CADAS_TTS_VOICE ?? "Charon", model: process.env.CADAS_TTS_MODEL ?? "gemini-3.8-flash-lite-tts", ...(credentialSlot === undefined ? {} : { credentialSlot }) })
});
if (!response.ok) {
  const message = await response.text();
  throw new Error("CADAS Voice Studio rejected narration (" + response.status + "): " + message.slice(0, 1000));
}
const provider = response.headers.get("x-tts-provider");
if (provider !== "gemini") throw new Error("Refusing mock/test-tone audio. Expected X-TTS-Provider=gemini, received " + String(provider));
const contentType = response.headers.get("content-type") ?? "";
if (!contentType.includes("audio/wav")) throw new Error("Voice Studio response is not audio/wav.");
const wav = Buffer.from(await response.arrayBuffer());
if (wav.length < 44 || wav.toString("ascii", 0, 4) !== "RIFF" || wav.toString("ascii", 8, 12) !== "WAVE") throw new Error("Returned audio is not a valid RIFF/WAVE file.");
const sha256 = createHash("sha256").update(wav).digest("hex");
const expectedSha = response.headers.get("x-cadas-asset-sha256");
if (!expectedSha || expectedSha !== sha256) throw new Error("WAV SHA-256 does not match Voice Studio response metadata.");
const tempPath = wavPath + ".tmp";
await mkdir(path.dirname(wavPath), { recursive: true });
await writeFile(tempPath, wav);
const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", tempPath], { encoding: "utf8" }));
const audio = probe.streams?.find((stream) => stream.codec_type === "audio");
const durationSeconds = Number(probe.format?.duration);
if (!audio || !(durationSeconds > 0)) throw new Error("Generated WAV failed audio stream/duration verification.");
await rename(tempPath, wavPath);
const manifest = {
  status: "generated_verified", assetId: response.headers.get("x-cadas-asset-id"),
  provider, model: response.headers.get("x-tts-model"), voice: response.headers.get("x-tts-voice"), credentialSlot: credentialSlot ?? null,
  segments: Number(response.headers.get("x-tts-segments")), durationSeconds, bytes: wav.length,
  sha256, narrationSha256: createHash("sha256").update(narration).digest("hex"),
  sourceScript: narrationPath, generatedAt: new Date().toISOString()
};
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
process.stdout.write(JSON.stringify({ wavPath, manifestPath, ...manifest }, null, 2) + "\n");
