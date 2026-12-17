import { createHmac, createHash, randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { copyFile, mkdir, mkdtemp, readFile, rm, stat, unlink } from "node:fs/promises";
import path from "node:path";
import { Pool, type PoolClient } from "pg";
import { S3ObjectStorage } from "./object-storage.js";

const execFileAsync=promisify(execFile);
type AiJob={
  id:string; chapter_code:string; session_id:string; source_fingerprint:string; prompt_sha256:string;
  provider:string; model_id:string; request_manifest:Record<string,unknown>;
  max_prompt_tokens:number; max_output_tokens:number;
};
type ArtifactType="student_lesson"|"private_assessment"|"generation_manifest"|"html_candidate";
type Uploaded={type:ArtifactType;uri:string;sha256:string;mime:string;size:number;metadata:Record<string,unknown>};
type DraftManifest={
  sourceFingerprint:string; outputFingerprint:string; generatedAt:string;
  model:{id:string;responseId:string}; usage:{promptTokenCount:number;candidatesTokenCount:number;thoughtsTokenCount:number;billableOutputTokenCount:number;totalTokenCount:number};
  artifacts:{privateAssessment:{fileName:string;sha256:string}};
};
const sha=(v:string|Buffer)=>createHash("sha256").update(v).digest("hex");
function required(name:string):string{const v=process.env[name]?.trim();if(!v)throw new Error("Missing AI worker configuration: "+name);return v;}
function workerSecret():Buffer{const v=required("AI_WORKER_CONTEXT_SECRET");if(!/^(?:[a-f0-9]{2}){32,}$/i.test(v))throw new Error("AI_WORKER_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");return Buffer.from(v,"hex");}
function signed(workerId:string,key:Buffer){const payload=JSON.stringify({audience:"cadas-video-ai-worker",workerId,expiresAt:Math.floor(Date.now()/1000)+90});return{payload,signature:createHmac("sha256",key).update(payload).digest("hex")};}
async function asWorker<T>(pool:Pool,workerId:string,key:Buffer,fn:(client:PoolClient)=>Promise<T>):Promise<T>{
  const c=await pool.connect();try{await c.query("BEGIN");await c.query("SET LOCAL ROLE cadas_video_ai_worker");const ctx=signed(workerId,key);await c.query("SELECT set_config('app.worker_context_payload',$1,true),set_config('app.worker_context_signature',$2,true)",[ctx.payload,ctx.signature]);const out=await fn(c);await c.query("COMMIT");return out;}catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();}
}
export function validateAiJobScope(job:Pick<AiJob,"chapter_code"|"session_id"|"provider"|"model_id"|"request_manifest"|"source_fingerprint"|"prompt_sha256">):void{
  if(job.chapter_code!=="G04-M01"||!/^M01-C[1-9]-O1$/.test(job.session_id))throw new Error("AI worker pilot is restricted to G04-M01 online O1 sessions.");
  if(job.provider!=="google_gemini")throw new Error("Unsupported AI authoring provider.");
  if(typeof job.request_manifest.sourceFingerprint!=="string"||typeof job.request_manifest.promptSha256!=="string")throw new Error("Request manifest source/prompt fingerprints are incomplete.");
  if(job.request_manifest.chapterCode!==job.chapter_code||job.request_manifest.sessionId!==job.session_id)throw new Error("Request manifest chapter/session identity does not match the queue row.");
  if(job.request_manifest.sourceFingerprint!==job.source_fingerprint||job.request_manifest.promptSha256!==job.prompt_sha256)throw new Error("Request manifest source/prompt fingerprints do not match the queue row.");
}
export function classifyAiError(error:unknown):{code:string;message:string}{
  const e=error as {message?:string;stderr?:string;code?:string};
  const message=[e?.message,e?.stderr].filter(Boolean).join(" ").slice(0,1200);
  const code=e?.code==="GEMINI_USAGE_RECONCILIATION_REQUIRED"?"GEMINI_USAGE_RECONCILIATION_REQUIRED"
    :message.match(/(GEMINI_KEY_POOL_COOLDOWN|GEMINI_KEY_POOL_UNAVAILABLE|RESOURCE_EXHAUSTED|QUOTA_EXCEEDED|RATE_LIMIT_EXCEEDED)/)?.[1]
    ??(message.includes("401")||message.includes("403")?"GEMINI_AUTH_FAILED":"AI_AUTHORING_FAILED");
  return{code,message:message.slice(0,900)||"AI authoring failed."};
}
async function claim(pool:Pool,workerId:string,key:Buffer):Promise<AiJob|null>{
  return asWorker(pool,workerId,key,async c=>(await c.query<AiJob>("SELECT * FROM cadas_video.claim_ai_authoring_job($1,120)",[workerId])).rows[0]??null);
}
async function checkBudget(pool:Pool,workerId:string,key:Buffer,job:AiJob,usage:{promptTokenCount:number;outputTokenCount:number}):Promise<boolean>{
  return asWorker(pool,workerId,key,async c=>(await c.query<{allowed:boolean}>("SELECT cadas_video.ai_authoring_cost_within_budget($1,$2,$3,$4) AS allowed",[job.id,workerId,usage.promptTokenCount,usage.outputTokenCount])).rows[0]?.allowed===true);
}
async function markProviderRequestStarted(pool:Pool,workerId:string,key:Buffer,id:string):Promise<boolean>{
  return asWorker(pool,workerId,key,async c=>(await c.query<{started:boolean}>(
    "SELECT cadas_video.mark_ai_authoring_provider_request_started($1,$2) AS started",[id,workerId]
  )).rows[0]?.started===true);
}
async function heartbeat(pool:Pool,workerId:string,key:Buffer,id:string):Promise<boolean>{
  return asWorker(pool,workerId,key,async c=>(await c.query<{alive:boolean}>("SELECT cadas_video.heartbeat_ai_authoring_job($1,$2,120) AS alive",[id,workerId])).rows[0]?.alive===true);
}
function parseOutput(stdout:string):Record<string,unknown>{
  const lines=stdout.trim().split(/\r?\n/);for(let i=lines.length-1;i>=0;i--){try{const v=JSON.parse(lines[i]);if(v&&typeof v==="object"&&!Array.isArray(v))return v;}catch{continue;}}
  throw new Error("AI generation command returned no JSON manifest.");
}
async function prepareWorkspace(workDir:string):Promise<string>{
  const root=path.join(workDir,"repo");
  const files=[
    "scripts/generate-g04-session-draft.mjs","scripts/compile-g04-ai-session-html.mjs",
    "scripts/lib/gemini-client.mjs","scripts/lib/gemini-usage.mjs","scripts/lib/session-draft-contract.mjs",
    "prompts/ai/session-draft-g04-v1.md",
    "production/chapters/mathematics/sd/g04-m01/chapter.json",
    "production/chapters/mathematics/sd/g04-m01/references.md",
    "production/chapters/mathematics/sd/g04-m01/raw-materials.md",
    "production/chapters/mathematics/sd/g04-m01/thematic-concept.md",
    "production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md",
    "production/curriculum/mathematics/regular/grade-4-9-session-planning.md",
    "production/standards/ACADEMIC-CONTENT-STANDARD.md"
  ];
  for(const relative of files){const destination=path.join(root,relative);await mkdir(path.dirname(destination),{recursive:true});await copyFile(path.join(process.cwd(),relative),destination);}
  return root;
}
async function runDraft(job:AiJob,root:string,privateDir:string,signal:AbortSignal){
  const prompt=await readFile(path.join(root,"prompts/ai/session-draft-g04-v1.md"),"utf8");
  if(sha(prompt)!==job.prompt_sha256)throw new Error("Prompt SHA-256 differs from the pinned queue job; provider was not called.");
  const model=process.env.GEMINI_MODEL_ID??"gemini-3.8-flash";
  if(job.model_id!==model)throw new Error("Queued model ID differs from the worker's configured Gemini model.");
  if(!process.env.GEMINI_CREDENTIALS_JSON?.trim())throw new Error("AI worker requires GEMINI_CREDENTIALS_JSON with verified Google Cloud project IDs; legacy unprojected key pools are not accepted.");
  const env={...process.env,CADAS_PRIVATE_ASSESSMENT_DIR:privateDir,CADAS_AI_USAGE_SIDECAR:path.join(path.dirname(privateDir),"provider-usage.json"),AI_MAX_PROMPT_TOKENS:String(job.max_prompt_tokens),AI_MAX_OUTPUT_TOKENS:String(job.max_output_tokens)};
  const generated=await execFileAsync(process.execPath,["scripts/generate-g04-session-draft.mjs",job.chapter_code,job.session_id,job.source_fingerprint],{cwd:root,env,signal,timeout:15*60_000,maxBuffer:8*1024*1024});
  const summary=parseOutput(generated.stdout),outputDir=path.resolve(root,String(summary.outputDir));
  const allowed=path.resolve(root,"production/chapters/mathematics/sd/g04-m01/outputs/ai-drafts")+path.sep;
  if(!outputDir.startsWith(allowed))throw new Error("Draft output path escaped the G04-M01 approved directory.");
  if(summary.sourceFingerprint!==job.source_fingerprint||job.request_manifest.sourceFingerprint!==job.source_fingerprint)throw new Error("Draft source fingerprint differs from queued source.");
  const manifest=JSON.parse(await readFile(path.join(outputDir,"generation-manifest.json"),"utf8")) as DraftManifest;
  if(manifest.sourceFingerprint!==job.source_fingerprint||manifest.model.id!==job.model_id)throw new Error("Draft manifest source/model mismatch.");

  const privateName=manifest.artifacts.privateAssessment.fileName;
  if(path.basename(privateName)!==privateName)throw new Error("Private assessment filename is invalid.");
  const privatePath=path.join(privateDir,job.chapter_code,job.session_id,privateName);
  const privateText=await readFile(privatePath,"utf8");
  if(sha(privateText)!==manifest.artifacts.privateAssessment.sha256)throw new Error("Private assessment checksum mismatch.");
  const htmlCommand=await execFileAsync(process.execPath,["scripts/compile-g04-ai-session-html.mjs",outputDir],{cwd:root,env,signal,timeout:120_000,maxBuffer:4*1024*1024});
  const htmlSummary=parseOutput(htmlCommand.stdout),htmlPath=path.resolve(root,String(htmlSummary.htmlPath));
  const htmlRoot=path.resolve(root,"production/chapters/mathematics/sd/g04-m01/outputs/student-html/ai-candidates",job.session_id)+path.sep;
  if(!htmlPath.startsWith(htmlRoot))throw new Error("HTML candidate path escaped the approved session directory.");
  const htmlManifestPath=htmlPath.replace(/\.html$/,".manifest.json");
  const htmlManifest=JSON.parse(await readFile(htmlManifestPath,"utf8"));
  if(htmlManifest.status!=="HTML_CANDIDATE_NOT_ACADEMICALLY_APPROVED"||htmlManifest.privateAssessmentEmbedded!==false)throw new Error("HTML candidate is not safely separated from private assessment.");
  const htmlText=await readFile(htmlPath,"utf8");
  if(/expectedAnswer|acceptedAlternatives|privateAssessment/i.test(htmlText))throw new Error("Private assessment fields were found in student HTML candidate.");
  return{
    outputDir,htmlPath,htmlManifestPath,privatePath,manifest,
    usage:{promptTokenCount:manifest.usage.promptTokenCount,outputTokenCount:manifest.usage.billableOutputTokenCount,responseId:manifest.model.responseId},
    files:[
      {path:path.join(outputDir,"student-lesson.json"),type:"student_lesson" as const,mime:"application/json",metadata:{visibility:"candidate",sourceFingerprint:job.source_fingerprint,outputFingerprint:manifest.outputFingerprint}},
      {path:privatePath,type:"private_assessment" as const,mime:"application/json",metadata:{visibility:"reviewer_only",sourceFingerprint:job.source_fingerprint,outputFingerprint:manifest.outputFingerprint}},
      {path:path.join(outputDir,"generation-manifest.json"),type:"generation_manifest" as const,mime:"application/json",metadata:{sourceFingerprint:job.source_fingerprint,outputFingerprint:manifest.outputFingerprint}},
      {path:htmlPath,type:"html_candidate" as const,mime:"text/html; charset=utf-8",metadata:{status:htmlManifest.status,privateAssessmentEmbedded:false,sourceFingerprint:job.source_fingerprint}}
    ]
  };
}
async function finish(pool:Pool,workerId:string,key:Buffer,job:AiJob,succeeded:boolean,error:unknown,usage:{promptTokenCount:number;outputTokenCount:number;responseId:string}|null,uploaded:Uploaded[]):Promise<string>{
  return asWorker(pool,workerId,key,async c=>{
    for(const a of uploaded)await c.query(
      "INSERT INTO cadas_video.ai_authoring_artifacts(ai_authoring_job_id,artifact_type,storage_uri,sha256,mime_type,byte_size,metadata) VALUES($1,$2,$3,$4,$5,$6,$7::jsonb) ON CONFLICT(ai_authoring_job_id,artifact_type,sha256) DO NOTHING",
      [job.id,a.type,a.uri,a.sha256,a.mime,a.size,JSON.stringify(a.metadata)]);
    const failure=succeeded?null:classifyAiError(error);
    const result=succeeded?{schemaVersion:"1.0.0",status:"DRAFT_TECHNICAL_VALIDATION_ONLY_NOT_ACADEMIC_APPROVED",chapterCode:job.chapter_code,sessionId:job.session_id,sourceFingerprint:job.source_fingerprint,modelId:job.model_id,artifacts:uploaded.map(({type,uri,sha256,mime,size})=>({type,uri,sha256,mimeType:mime,byteSize:size})),approval:{academic:"PENDING",owner:"PENDING",externalAudit:"NOT_RUN"}}:null;
    const row=await c.query<{status:string}>("SELECT cadas_video.finish_ai_authoring_job($1,$2,$3,$4::jsonb,60,$5,$6,$7,$8::jsonb) AS status",[
      job.id,workerId,succeeded,failure?JSON.stringify(failure):null,usage?.promptTokenCount??0,usage?.outputTokenCount??0,usage?.responseId??null,result?JSON.stringify(result):null]);
    return row.rows[0]?.status??"unknown";
  });
}
async function processJob(pool:Pool,storage:S3ObjectStorage,workerId:string,key:Buffer,job:AiJob,workRoot:string){
  let lost=false,busy=false,usage:null|{promptTokenCount:number;outputTokenCount:number;responseId:string}=null;
  const attemptedObjectUris:string[]=[];
  let registrationAttempted=false;
  const controller=new AbortController(),dir=await mkdtemp(path.join(workRoot,"ai-"+job.id+"-")),privateDir=path.join(dir,"private");
  await mkdir(privateDir,{recursive:true,mode:0o700});
  const timer=setInterval(()=>{if(busy||lost)return;busy=true;void heartbeat(pool,workerId,key,job.id).then(alive=>{if(!alive){lost=true;controller.abort();}}).catch(()=>{lost=true;controller.abort();}).finally(()=>{busy=false;});},30_000);
  timer.unref();
  try{
    validateAiJobScope(job);
    const workspaceRoot=await prepareWorkspace(dir);
    const providerStarted=await markProviderRequestStarted(pool,workerId,key,job.id);
    if(!providerStarted)throw new Error("AI provider request could not start because the job lease was lost.");
    const draft=await runDraft(job,workspaceRoot,privateDir,controller.signal);usage=draft.usage;
    if(lost)throw new Error("AI lease lost before artifact upload.");
    if(!await checkBudget(pool,workerId,key,job,usage)){
      const blocked=await finish(pool,workerId,key,job,true,null,usage,[]);
      if(blocked!=="blocked_budget")throw new Error("Budget preflight expected blocked_budget but returned "+blocked);
      process.stderr.write(JSON.stringify({event:"ai_authoring.blocked_budget",jobId:job.id,usage})+"\\n");
      return;
    }
    const prefix=["ai-authoring",job.chapter_code,job.session_id,job.source_fingerprint,job.id].join("/");
    const uploaded:Uploaded[]=[];
    for(const f of draft.files){
      const objectKey=prefix+"/"+f.type+"-"+path.basename(f.path);
      const objectUri=storage.uriForKey(objectKey);
      // Record the deterministic key before PUT: a timeout can occur after the
      // object store accepted the write but before the client received its response.
      attemptedObjectUris.push(objectUri);
      const u=await storage.uploadFile(f.path,objectKey,f.mime);
      const verifyPath=path.join(dir,"readback-"+f.type);
      const readback=await storage.download(u.uri,verifyPath,u.sha256);
      const verifiedStat=await stat(verifyPath);
      await unlink(verifyPath);
      if(readback.byteSize!==u.byteSize||verifiedStat.size!==u.byteSize)throw new Error("Private object storage read-back size mismatch for "+f.type+".");
      uploaded.push({type:f.type,uri:u.uri,sha256:u.sha256,mime:f.mime,size:u.byteSize,metadata:f.metadata});
    }
    if(lost)throw new Error("AI lease lost before artifact registration.");
    registrationAttempted=true;
    const status=await finish(pool,workerId,key,job,true,null,usage,uploaded);
    if(status==="blocked_budget"||status==="blocked_quota"){process.stderr.write(JSON.stringify({event:"ai_authoring.blocked",jobId:job.id,status})+"\\n");return;}
    if(status!=="succeeded")throw new Error("AI queue completion returned "+status);
    process.stdout.write(JSON.stringify({event:"ai_authoring.succeeded",jobId:job.id,chapterCode:job.chapter_code,sessionId:job.session_id,artifactCount:uploaded.length,usage,status:"DRAFT_NOT_APPROVED"})+"\n");
  }catch(error){
    // A partial upload must not leave unregistered private objects behind.
    // Delete all deterministic keys attempted by this lease, including the
    // object whose PUT may have succeeded before a network timeout.
    const cleanup=registrationAttempted
      ? []
      : await Promise.allSettled(attemptedObjectUris.map(uri=>storage.deleteObject(uri)));
    const cleanupFailures=cleanup.filter(result=>result.status==="rejected");
    if(cleanupFailures.length){
      process.stderr.write(JSON.stringify({event:"ai_authoring.orphan_cleanup_incomplete",jobId:job.id,failedDeletes:cleanupFailures.length})+"\\n");
    }
    let usageReconciliationIssue: {code:string;message:string}|null=null;
    const providerFailureText=[(error as {message?:string;stderr?:string})?.message,(error as {stderr?:string})?.stderr].filter(Boolean).join(" ");
    if((error as {code?:string})?.code==="GEMINI_REQUEST_TIMEOUT"||/GEMINI_REQUEST_TIMEOUT|GEMINI_TRANSPORT_UNKNOWN|Gemini request timed out|Gemini request transport failed after dispatch/.test(providerFailureText)){
      usageReconciliationIssue={code:"GEMINI_USAGE_RECONCILIATION_REQUIRED",message:"Gemini request timed out or lost transport after dispatch; provider may have accepted/billed it, but no usage response was received."};
    }
    if(!usage){
      try{
        const sidecar=JSON.parse(await readFile(path.join(dir,"provider-usage.json"),"utf8"));
        if(Number.isFinite(sidecar.usage?.promptTokenCount)&&Number.isFinite(sidecar.usage?.billableOutputTokenCount)&&typeof sidecar.responseId==="string"){
          usage={promptTokenCount:sidecar.usage.promptTokenCount,outputTokenCount:sidecar.usage.billableOutputTokenCount,responseId:sidecar.responseId};
        }else if(sidecar.providerResponseReceived===true||sidecar.requestMayHaveBeenAccepted===true){
          usageReconciliationIssue={
            code:"GEMINI_USAGE_RECONCILIATION_REQUIRED",
            message:"Gemini returned a provider response but usage could not be reconciled. responseId="+String(sidecar.responseId??"unknown")+" normalizationError="+String(sidecar.normalizationError??"missing usage metadata")+" rawUsage="+JSON.stringify(sidecar.usage??null).slice(0,350)
          };
        }
      }catch(sidecarError){if(!(sidecarError&&typeof sidecarError==="object"&&"code" in sidecarError&&(sidecarError as {code?:string}).code==="ENOENT"))process.stderr.write("AI usage sidecar could not be read: "+String(sidecarError)+"\\n");}
    }
    if(lost){process.stderr.write("AI job "+job.id+" lease lost; leaving it for expiry recovery.\n");return;}
    try{const recordedError=usageReconciliationIssue??error;const status=await finish(pool,workerId,key,job,false,recordedError,usage,[]);process.stderr.write(JSON.stringify({event:"ai_authoring.failed",jobId:job.id,status,error:classifyAiError(recordedError)})+"\\n");}
    catch(finishError){process.stderr.write("AI failure could not be recorded: "+String(finishError)+"\n");}
  }finally{clearInterval(timer);await rm(dir,{recursive:true,force:true});}
}
export async function runOneAiAuthoringJob(pool:Pool,storage:S3ObjectStorage,workerId:string,key:Buffer,workRoot:string):Promise<boolean>{
  const job=await claim(pool,workerId,key);if(!job)return false;await processJob(pool,storage,workerId,key,job,workRoot);return true;
}
async function main(){
  const workerId=process.env.AI_WORKER_ID?.trim()||"cadas-ai-worker-"+randomUUID(),key=workerSecret();
  const pool=new Pool({connectionString:required("AI_WORKER_DATABASE_URL"),max:4,ssl:process.env.DATABASE_SSL==="require"?{rejectUnauthorized:true}:undefined});
  const storage=new S3ObjectStorage({endpoint:required("OBJECT_STORAGE_ENDPOINT"),bucket:required("OBJECT_STORAGE_BUCKET"),region:process.env.OBJECT_STORAGE_REGION||"us-east-1",accessKey:required("OBJECT_STORAGE_ACCESS_KEY"),secretKey:required("OBJECT_STORAGE_SECRET_KEY")});
  const workRoot=path.resolve(process.env.AI_WORK_ROOT||"/work");await mkdir(workRoot,{recursive:true});
  let stopping=false;process.on("SIGTERM",()=>{stopping=true;});process.on("SIGINT",()=>{stopping=true;});
  process.stdout.write(JSON.stringify({event:"ai_authoring_worker.started",workerId,scope:"G04-M01 O1 pilot only"})+"\n");
  try{while(!stopping){let claimed=false;try{claimed=await runOneAiAuthoringJob(pool,storage,workerId,key,workRoot);}catch(e){process.stderr.write("AI queue poll failed: "+String(e)+"\n");}if(!claimed)await new Promise(r=>setTimeout(r,Number(process.env.AI_WORKER_POLL_INTERVAL_MS||3000)));}}
  finally{await pool.end();process.stdout.write(JSON.stringify({event:"ai_authoring_worker.stopped",workerId})+"\n");}
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(new URL(import.meta.url).pathname))main().catch(e=>{process.stderr.write(String(e?.stack||e)+"\n");process.exitCode=1;});
