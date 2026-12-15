import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

function send(response: ServerResponse, status: number, payload: unknown): void {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" });
  response.end(JSON.stringify(payload));
}

/**
 * Health-only API server used when required runtime configuration is missing.
 * It proves the process is running on the deployment target (liveness) while
 * every dependency-backed route fails closed with an honest not-ready status.
 * Only configuration key NAMES are exposed, never values.
 */
export function createDegradedApiServer(missing: readonly string[]): Server {
  return createServer((request: IncomingMessage, response: ServerResponse) => {
    const method = request.method ?? "GET";
    const url = new URL(request.url ?? "/", "http://localhost");
    if (method === "GET" && url.pathname === "/api/health/live") {
      send(response, 200, { status: "live", mode: "degraded" });
      return;
    }
    if (method === "GET" && url.pathname === "/api/health/ready") {
      send(response, 503, { status: "not_ready", reason: "missing_configuration", missing });
      return;
    }
    send(response, 503, { error: { code: "SERVICE_NOT_CONFIGURED", message: "Required server configuration is missing.", missing } });
  });
}
