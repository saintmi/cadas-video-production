import { useState } from "react";
import { CheckCircle2, Copy, Play, ShieldCheck } from "lucide-react";

type Artifact = { id:string; kind:string; object_uri:string; sha256:string; mime_type:string; byte_size:number|string; duration_ms?:number|string|null; metadata?:Record<string,unknown> };
type ApiError = { error?: { message?:string; code?:string } };

async function call<T>(token:string,path:string,method="GET",body?:unknown):Promise<T>{
  const headers:Record<string,string>={authorization:"Bearer "+token};
  if(body!==undefined)headers["content-type"]="application/json";
  const response=await fetch(path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:"no-store"});
  const payload=await response.json().catch(()=>({})) as T&ApiError;
  if(!response.ok)throw new Error(payload.error?.message??payload.error?.code??("HTTP "+response.status));
  return payload;
}
async function getPreviewToken():Promise<string>{
  const response=await fetch("/api/preview/session",{method:"POST",cache:"no-store"});
  const payload=await response.json().catch(()=>({})) as {token?:string;error?:{message?:string}};
  if(!response.ok||!payload.token)throw new Error(payload.error?.message??"Preview test session is not configured.");
  return payload.token;
}
export default function LiveE2EPanel(){
  const [token,setToken]=useState(""); const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("Belum terhubung"); const [validation,setValidation]=useState("");
  const [jobStatus,setJobStatus]=useState(""); const [projectId,setProjectId]=useState("");
  const [videoId,setVideoId]=useState(""); const [jobId,setJobId]=useState("");
  const [artifacts,setArtifacts]=useState<Artifact[]>([]); const [log,setLog]=useState<string[]>([]);
  const note=(s:string)=>setLog(v=>[...v,new Date().toLocaleTimeString()+" · "+s]);
  const connect=async()=>{const t=await getPreviewToken();setToken(t);setStatus("Sesi Preview tersambung");note("Protected Preview session connected.");return t;};
  const run=async()=>{
    setBusy(true);setLog([]);setArtifacts([]);setValidation("");setJobStatus("");
    try{
      const t=token||await connect(); const suffix=new Date().toISOString().replace(/[^0-9]/g,"").slice(0,14);
      const p=await call<{id:string}>(t,"/api/projects","POST",{code:"E2E"+suffix,title:"CADAS Video isolated E2E "+suffix,description:"Synthetic technical fixture only."});
      setProjectId(p.id);note("Project created "+p.id);
      const v=await call<{id:string}>(t,"/api/projects/"+p.id+"/videos","POST",{code:"RENDER-"+suffix,title:"Synthetic render pipeline test",learnerLevel:"SMP Kelas 9"});
      setVideoId(v.id);note("Video created "+v.id);
      const manifest={
        schemaVersion:"1.0.0",projectId:p.id,videoId:v.id,title:"CADAS Video Preview E2E — Synthetic Fixture",
        learnerLevel:"SMP Kelas 9",aspectRatio:"16:9",width:1920,height:1080,sourceRevision:"preview-e2e-v1",scriptRevision:"preview-e2e-v1",
        targetDurationMs:500,candidateDelivery:"always",humanApprovalGate:false,releaseAuthority:"cadas-cara-cerdas",
        scenes:[{id:"e2e-scene-01",title:"Synthetic render smoke",learningObjective:"Verify isolated render and artifact pipeline.",startMs:0,endMs:500,narrationText:"Uji.",expectedWordsPerMinute:120,pauseMs:0,canvaPage:1,canvaAssetId:"e2e-slide-01",audioAssetId:"e2e-audio-01",requiredVisualTerms:[],academicCheckIds:["e2e-claim-01"]}],
        academicChecks:[{id:"e2e-claim-01",claim:"Fixture validates technical pipeline only.",sourceReference:"preview-e2e#claim-1",category:"concept",decision:"verified",verificationMethod:"deterministic",evidence:"Synthetic fixture; not academic approval."}],
        assets:[
          {id:"e2e-slide-01",kind:"canva_page",uri:"s3://cadas-video-e2e-artifacts-dr3ss5/cadas-video/e2e/slide.png",sha256:"fc39491eb42cf7dce7cb39e75ba7d4ef99ad99d6e4d43b63de6cd555e62d5286",version:"preview-e2e-v1",pageNumber:1,width:640,height:360},
          {id:"e2e-audio-01",kind:"audio",uri:"s3://cadas-video-e2e-artifacts-dr3ss5/cadas-video/e2e/narration.wav",sha256:"9f7efb67124121942e52c8791d461d3363c524596845c3f6f688dbead162f5c2",version:"preview-e2e-v1",durationMs:500}
        ]
      };
      await call(t,"/api/videos/"+v.id+"/manifest","PUT",{manifest,revision:"preview-e2e-v1"});note("Manifest saved with pinned asset hashes.");
      const val=await call<{id:string;status:string}>(t,"/api/videos/"+v.id+"/validations","POST",{phase:"pre_render"});
      setValidation(val.status);note("Pre-render validation: "+val.status);
      const job=await call<{id:string}>(t,"/api/videos/"+v.id+"/render-jobs","POST",{jobType:"full_render",validationRunId:val.id,idempotencyKey:"preview-e2e-"+crypto.randomUUID()});
      setJobId(job.id);note("Render job queued "+job.id);
      let done=false;
      for(let i=0;i<60;i++){
        const jobs=await call<{items:Array<{id:string;status:string;error?:string|null}>}>(t,"/api/videos/"+v.id+"/render-jobs");
        const current=jobs.items.find(x=>x.id===job.id);
        if(current){setJobStatus(current.status);if(current.status==="succeeded"){done=true;break;}if(current.status==="failed"||current.status==="cancelled")throw new Error(current.error||current.status);}
        await new Promise(resolve=>window.setTimeout(resolve,2000));
      }
      if(!done)throw new Error("Render job belum selesai dalam 120 detik.");
      const result=await call<{items:Artifact[]}>(t,"/api/videos/"+v.id+"/artifacts");
      setArtifacts(result.items);setStatus("Render E2E selesai");note("Artifacts retrieved: "+result.items.length);
    }catch(e){const m=e instanceof Error?e.message:String(e);setStatus("Gagal: "+m);note("ERROR · "+m);}
    finally{setBusy(false);}
  };
  return <section className="panel live-e2e">
    <div className="heading"><div><small>PROTECTED PREVIEW · ISOLATED NON-PRODUCTION</small><h3>Live render end-to-end</h3><p>Project → video → manifest → validation → queue → worker → MP4 → audit artifact.</p></div><b className={jobStatus==="succeeded"?"pass":"fail"}>{jobStatus||"IDLE"}</b></div>
    <div className="notice"><ShieldCheck/> Sesi ini hanya untuk Preview ber-SSO. PNG dan WAV yang digunakan adalah fixture sintetis, bukan materi pelajaran atau persetujuan akademik.</div>
    <div className="live-actions"><button disabled={busy} onClick={()=>void connect().catch(e=>{setStatus(String(e));note("ERROR · "+String(e));})}><ShieldCheck/> Hubungkan sesi Preview</button><button className="gold" disabled={busy} onClick={()=>void run()}><Play/> {busy?"Render berjalan…":"Jalankan full render E2E"}</button></div>
    <p className="live-status"><b>Status:</b> {status}{validation&&" · Validation: "+validation}</p>
    {(projectId||videoId||jobId)&&<div className="live-ids">{projectId&&<p><b>Project</b><code>{projectId}</code></p>}{videoId&&<p><b>Video</b><code>{videoId}</code></p>}{jobId&&<p><b>Job</b><code>{jobId}</code></p>}</div>}
    {artifacts.length>0&&<div className="live-artifacts"><div className="heading"><b>Artifacts</b><small>{artifacts.length} object(s)</small></div>{artifacts.map(a=><article className="live-artifact" key={a.id}><b>{a.kind.toUpperCase()} · {a.mime_type} · {Number(a.byte_size).toLocaleString()} bytes</b><code>{a.object_uri}</code><small>SHA-256 · {a.sha256}</small><button onClick={()=>void navigator.clipboard.writeText(a.object_uri)}><Copy/> Salin URI</button>{a.metadata?.auditStatus==="PASS"&&<span className="pass"><CheckCircle2/> Audit PASS</span>}</article>)}</div>}
    <div className="live-log"><div className="heading"><b>Execution log</b><small>{log.length} event(s)</small></div>{log.length?log.map((x,i)=><p key={i}>{x}</p>):<p>Belum ada eksekusi.</p>}</div>
    <div className="notice">Untuk video pelajaran nyata, gunakan aset Canva dan audio Charon yang telah dipetakan. E2E ini membuktikan infrastruktur dan renderer, bukan kualitas isi pelajaran.</div>
  </section>;
}
