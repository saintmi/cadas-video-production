import { Pool } from "pg";
import { createApiServer } from "./api.js";

type ApiResponse = { status: number; body: Record<string, unknown> };
function ensure(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;
  const contextSecret = process.env.API_CONTEXT_SECRET;
  const otherProjectId = process.env.API_TEST_OTHER_PROJECT_ID;
  if (!databaseUrl || !contextSecret || !otherProjectId) throw new Error("DATABASE_URL, API_CONTEXT_SECRET and API_TEST_OTHER_PROJECT_ID are required.");
  const identity = { issuer: "https://issuer.test", subject: "user-a" };
  const pool = new Pool({ connectionString: databaseUrl, max: 3 });
  const server = createApiServer({
    pool,
    contextSecret,
    queueEnabled: true,
    bootstrapAdmins: new Set([identity.issuer + "|" + identity.subject]),
    authenticate: async (token) => {
      if (token === "ci-api-smoke-token") return identity;
      if (token === "ci-project-admin-token") return { issuer: identity.issuer, subject: "user-d" };
      throw new Error("Invalid CI test token.");
    }
  });
  try {
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("API smoke server did not bind.");
    const baseUrl = "http://127.0.0.1:" + address.port;
    async function call(method: string, route: string, body?: unknown, token = "ci-api-smoke-token"): Promise<ApiResponse> {
      const response = await fetch(baseUrl + route, {
        method,
        headers: { authorization: "Bearer " + token, "content-type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body)
      });
      return { status: response.status, body: await response.json() as Record<string, unknown> };
    }

    const projectList = await call("GET", "/api/projects");
    ensure(projectList.status === 200, "Authenticated project list should return 200.");
    const projects = projectList.body.items as Array<{ id: string; code: string }>;
    const project = projects.find((item) => item.code === "RLS-A");
    ensure(project, "User A must see its assigned project.");
    ensure(!projects.some((item) => item.code === "RLS-B"), "User A must not see project B.");
    const denied = await call("GET", "/api/projects/" + otherProjectId + "/videos");
    ensure(denied.status === 404, "Cross-project video lookup must be hidden as 404.");

    const createdProject = await call("POST", "/api/projects", { code: "API-CI-PROJECT", title: "API integration smoke" });
    ensure(createdProject.status === 201, "Allowlisted platform admin should create a project.");
    const provisionedUser = await call("POST", "/api/users", {
      issuer: identity.issuer, subject: "user-c", email: "user-c@example.test", displayName: "CI Consumer"
    });
    const provisionedProjectAdmin = await call("POST", "/api/users", {
      issuer: identity.issuer, subject: "user-d", email: "user-d@example.test", displayName: "CI Project Admin"
    });
    ensure(provisionedUser.status === 201 && provisionedProjectAdmin.status === 201, "Platform admin should provision OIDC identities.");
    const createdProjectId = String(createdProject.body.id);
    const grantProjectAdmin = await call("POST", "/api/projects/" + createdProjectId + "/members", {
      userId: String(provisionedProjectAdmin.body.id), role: "administrator"
    });
    ensure(grantProjectAdmin.status === 201, "Platform admin should grant the initial project administrator role.");
    const forbiddenProvision = await call("POST", "/api/users", {
      issuer: identity.issuer, subject: "user-e", email: "user-e@example.test"
    }, "ci-project-admin-token");
    ensure(forbiddenProvision.status === 403, "Project administrator must not provision global identities.");
    const deniedOtherProject = await call("POST", "/api/projects/" + project.id + "/members", {
      userId: String(provisionedUser.body.id), role: "consumer"
    }, "ci-project-admin-token");
    ensure(deniedOtherProject.status === 404, "Project administrator must not manage memberships in another project.");
    const assignedMember = await call("POST", "/api/projects/" + createdProjectId + "/members", {
      userId: String(provisionedUser.body.id), role: "consumer"
    }, "ci-project-admin-token");
    ensure(assignedMember.status === 201, "Project administrator should assign a consumer membership without platform-admin privileges.");
    const memberList = await call("GET", "/api/projects/" + createdProjectId + "/members", undefined, "ci-project-admin-token");
    const memberItems = memberList.body.items as Array<{ user_id: string; role: string }>;
    ensure(memberList.status === 200 && memberItems.some((item) => item.user_id === provisionedUser.body.id && item.role === "consumer"), "Project admin should read assigned memberships.");
    const removedMember = await call("DELETE", "/api/projects/" + createdProjectId + "/members/" + String(provisionedUser.body.id) + "/consumer", undefined, "ci-project-admin-token");
    ensure(removedMember.status === 200, "Project administrator should remove a membership.");

    const createdVideo = await call("POST", "/api/projects/" + project.id + "/videos", {
      code: "API-CI-VIDEO", title: "API database smoke", learnerLevel: "SMP Kelas 7"
    });
    ensure(createdVideo.status === 201, "Producer should create a video in its own project.");
    const videoId = String(createdVideo.body.id);
    const manifest = {
      schemaVersion: "1.0.0",
      projectId: project.id,
      videoId,
      title: "API database smoke",
      learnerLevel: "SMP Kelas 7",
      aspectRatio: "16:9",
      width: 1920,
      height: 1080,
      sourceRevision: "ci-source-v1",
      scriptRevision: "ci-script-v1",
      targetDurationMs: 10000,
      assets: [],
      academicChecks: [{
        id: "claim-1",
        claim: "Contoh klaim untuk validasi skema.",
        sourceReference: "ci#claim-1",
        category: "definition",
        decision: "verified",
        verificationMethod: "human",
        evidence: "Diperiksa oleh fixture CI.",
        reviewerId: "ci-reviewer"
      }],
      scenes: [{
        id: "scene-1",
        title: "Scene smoke",
        learningObjective: "Memastikan alur API dan validasi berjalan.",
        startMs: 0,
        endMs: 10000,
        narrationText: "",
        expectedWordsPerMinute: 125,
        pauseMs: 0,
        visualTemplate: { kind: "title_card", title: "Scene smoke", subtitle: "Template-backed manifest validation" },
        requiredVisualTerms: [],
        academicCheckIds: ["claim-1"]
      }]
    };
    const savedManifest = await call("PUT", "/api/videos/" + videoId + "/manifest", { revision: "ci-v1", manifest });
    ensure(savedManifest.status === 201, "Valid manifest should be stored as an immutable revision.");
    const validation = await call("POST", "/api/videos/" + videoId + "/validations", { phase: "pre_render" });
    ensure(validation.status === 201 && validation.body.status === "PASS", "Server-side manifest validation should PASS.");
    const renderBody = {
      jobType: "scene_preview",
      validationRunId: String(validation.body.id),
      idempotencyKey: "api-db-smoke-job-0001"
    };
    const firstJob = await call("POST", "/api/videos/" + videoId + "/render-jobs", renderBody);
    ensure(firstJob.status === 202, "Valid preview request should enqueue a render job.");
    const replayJob = await call("POST", "/api/videos/" + videoId + "/render-jobs", renderBody);
    ensure(replayJob.status === 200 && replayJob.body.id === firstJob.body.id, "Idempotent replay must return the original job.");
    const listedJobs = await call("GET", "/api/videos/" + videoId + "/render-jobs");
    const jobs = listedJobs.body.items as Array<{ id: string }>;
    ensure(listedJobs.status === 200 && jobs.length === 1, "Exactly one render job must exist after idempotent replay.");
    process.stdout.write(JSON.stringify({
      status: "PASS",
      rlsCrossProjectDenied: denied.status === 404,
      projectCreated: createdProject.status === 201,
      manifestValidation: validation.body.status,
      renderJobId: firstJob.body.id,
      idempotentReplay: replayJob.status === 200
    }) + "\n");
  } finally {
    if (server.listening) await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await pool.end();
  }
}
main().catch((error: unknown) => {
  process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n");
  process.exitCode = 1;
});
