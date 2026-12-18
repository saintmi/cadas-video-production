import { readFile } from "node:fs/promises";
import path from "node:path";
import { resolveVoiceRuntimeConfig } from "./lib/voice-runtime-config.mjs";
const narrationPath = process.argv[2] ? path.resolve(process.argv[2]) : null;
let narrationCharacters = 0;
const issues = [];
if (!narrationPath) issues.push("NARRATION_PATH_ARGUMENT_MISSING");
else {
  try {
    narrationCharacters = (await readFile(narrationPath, "utf8")).trim().length;
    if (narrationCharacters < 80) issues.push("NARRATION_SCRIPT_TOO_SHORT");
  } catch { issues.push("NARRATION_SCRIPT_UNREADABLE"); }
}
const runtime = resolveVoiceRuntimeConfig(process.env);
issues.push(...runtime.issues);
const report = {
  check: "voice-runtime-preflight",
  status: issues.length === 0 ? "READY_FOR_OWNER_APPROVED_TEST" : "BLOCKED",
  providerCallMade: false, secretsPrinted: false,
  narration: { pathProvided: Boolean(narrationPath), characters: narrationCharacters },
  runtime: { tokenConfigured: runtime.tokenConfigured, deploymentBypassConfigured: runtime.deploymentBypassConfigured,
    baseUrlConfigured: Boolean(runtime.selectedBaseUrl), voice: runtime.voice, model: runtime.model },
  issues
};
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
if (issues.length) process.exitCode = 1;
