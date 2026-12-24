import { createHmac } from "node:crypto";
import { Pool } from "pg";

function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

async function main() {
  const connectionString = process.env.DATABASE_ADMIN_URL;
  if (!connectionString) throw new Error("DATABASE_ADMIN_URL is required for the disposable migration smoke.");
  const pool = new Pool({ connectionString, max: 1 });
  const secret = Buffer.from("ab".repeat(32), "hex");

  async function assertContext(claims, expected, label) {
    const payload = JSON.stringify(claims);
    const signature = createHmac("sha256", secret).update(payload).digest("hex");
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        "SELECT set_config('app.context_payload',$1,true), set_config('app.context_signature',$2,true)",
        [payload, signature]
      );
      const result = await client.query("SELECT cadas_video.current_app_context() AS context");
      ensure((result.rows[0].context !== null) === expected, label + " returned an unexpected context result.");
      await client.query("ROLLBACK");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  try {
    const now = Math.floor(Date.now() / 1000);
    const base = { issuer: "https://issuer.test", subject: "expiry-smoke", userId: null, platformAdmin: false };
    await assertContext({ ...base, expiresAt: now - 1 }, false, "Expired signed API context");
    await assertContext({ ...base, expiresAt: now + 120 }, true, "Future signed API context");
    await assertContext(base, true, "Legacy signed API context without expiresAt");
    await assertContext({ ...base, expiresAt: "not-an-epoch" }, false, "Malformed expiresAt claim");
    console.log(JSON.stringify({
      status: "PASS",
      checks: [
        "expired context rejected",
        "future context accepted",
        "legacy context without expiresAt remains accepted",
        "malformed expiresAt rejected"
      ]
    }, null, 2));
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(JSON.stringify({ status: "FAIL", error: String(error?.message || error) }));
  process.exitCode = 1;
});
