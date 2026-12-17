import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run=promisify(execFile);
const sessionId=(process.argv[2]??"").toUpperCase();
if(!/^M01-C[1-9]-O1$/.test(sessionId))throw new Error("Usage: npm run ai:g04:enqueue -- M01-C1-O1 (G04-M01 O1 pilot only).");
const required=name=>{const v=process.env[name]?.trim();if(!v)throw new Error("Missing required enqueue configuration: "+name);return v;};
const apiUrl=new URL(required("CADAS_API_URL"));
if(apiUrl.protocol!=="https:"&&apiUrl.hostname!=="localhost"&&apiUrl.hostname!=="127.0.0.1")throw new Error("CADAS_API_URL must use HTTPS outside localhost.");
const projectId=required("CADAS_PROJECT_ID");
if(!/^[0-9a-f-]{36}$/i.test(projectId))throw new Error("CADAS_PROJECT_ID must be a UUID.");
const budget=Number(required("AI_JOB_BUDGET_USD"));
if(!Number.isFinite(budget)||budget<=0||budget>100)throw new Error("AI_JOB_BUDGET_USD must be greater than 0 and at most 100.");
const pricingPolicyId=required("AI_PRICING_POLICY_ID");
const token=required("CADAS_API_BEARER_TOKEN");
const modelId=process.env.GEMINI_MODEL_ID??"gemini-3.8-flash";
const {stdout}=await run(process.execPath,["scripts/g04-ai-source-fingerprint.mjs","G04-M01",sessionId],{maxBuffer:1024*1024});
const fingerprint=JSON.parse(stdout);
const idempotencyKey="ai-g04-m01-"+sessionId.toLowerCase()+"-"+fingerprint.sourceFingerprint.slice(0,24);
const response=await fetch(new URL("/api/projects/"+projectId+"/ai-authoring-jobs",apiUrl),{
  method:"POST",
  headers:{"authorization":"Bearer "+token,"content-type":"application/json"},
  body:JSON.stringify({
    chapterCode:"G04-M01",sessionId,sourceFingerprint:fingerprint.sourceFingerprint,
    promptSha256:fingerprint.promptSha256,provider:"google_gemini",modelId,
    pricingPolicyId,idempotencyKey,budgetLimitUsd:budget,
    maxPromptTokens:Number(process.env.AI_MAX_PROMPT_TOKENS??30000),
    maxOutputTokens:Number(process.env.AI_MAX_OUTPUT_TOKENS??12000),
    maxAttempts:Number(process.env.GEMINI_MAX_ATTEMPTS??3),priority:100
  }),
  signal:AbortSignal.timeout(30_000)
});
const body=await response.json().catch(()=>({}));
if(!response.ok)throw new Error("CADAS API rejected AI authoring enqueue (HTTP "+response.status+"): "+JSON.stringify(body.error??body).slice(0,800));
process.stdout.write(JSON.stringify({status:"ENQUEUED",jobId:body.id,queueStatus:body.status,chapterCode:"G04-M01",sessionId,sourceFingerprint:fingerprint.sourceFingerprint,idempotencyKey})+"\n");
