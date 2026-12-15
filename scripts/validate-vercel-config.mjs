#!/usr/bin/env node
// Validates the Vercel runtime configuration committed to the repository.
// Policy guards:
//   1. The API is a container service built from Dockerfile.api.
//   2. Frontend traffic routes to the frontend service and /api traffic to the api service.
//   3. The render-worker daemon is declared with ZERO instances everywhere; worker
//      activation requires an explicit owner-authorized change to this file plus the
//      persistent environment prerequisites in worker/README.md.
import { readFileSync } from "node:fs";

const file = new URL("../vercel.json", import.meta.url);
let config;
try {
  config = JSON.parse(readFileSync(file, "utf8"));
} catch (error) {
  console.error("vercel.json is not valid JSON: " + (error instanceof Error ? error.message : String(error)));
  process.exit(1);
}

const failures = [];
function check(condition, message) {
  if (!condition) failures.push(message);
}

check(config.$schema === "https://openapi.vercel.sh/vercel.json", "vercel.json must pin the official $schema.");

const services = config.services ?? {};
check(services.api?.root === ".", "services.api must build from the repository root.");
check(services.api?.entrypoint === "Dockerfile.api", "services.api must use Dockerfile.api as its container entrypoint.");
check(!!services.frontend, "services.frontend must be declared so the Vite static app keeps serving under the services model.");

const rewrites = config.rewrites ?? [];
check(
  rewrites.some((rewrite) => rewrite.source === "/api/(.*)" && rewrite.destination?.service === "api"),
  "rewrites must route /api/(.*) to the api service."
);
check(
  rewrites.some((rewrite) => rewrite.source === "/(.*)" && rewrite.destination?.service === "frontend"),
  "rewrites must route every other path to the frontend service."
);

const daemons = config.daemons ?? {};
const daemon = daemons["render-worker"];
check(!!daemon, "the render-worker daemon declaration must stay present.");
check(daemon?.entrypoint === "Dockerfile.worker", "the render-worker daemon must build Dockerfile.worker.");
check(daemon?.root === ".", "the render-worker daemon must build from the repository root.");
const instanceEntries = Object.entries(daemon?.instances ?? {});
check(instanceEntries.length > 0, "the render-worker daemon must declare explicit per-region instance counts.");
for (const [region, count] of instanceEntries) {
  check(count === 0, "render-worker daemon instances in " + region + " must be 0; scaling up requires explicit owner authorization.");
}

if (failures.length > 0) {
  console.error("Vercel runtime configuration validation failed:");
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}
console.log("vercel.json runtime configuration valid: api service, frontend service, render-worker daemon instances=0.");
