import { createHash } from "node:crypto";
import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { renderHyperFramesVideo } from "./hyperframes-render.js";
import { auditMediaFile } from "./audit.js";
import { auditRenderedMedia } from "../src/domain/post-render-audit.js";

function run(binary:string,args:string[]):Promise<void>{return new Promise((resolve,reject)=>{const child=spawn(binary,args,{stdio:"inherit",shell:false});child.once("error",reject);child.once("exit",code=>code===0?resolve():reject(new Error(binary+" exited with "+code)));});}
async function hash(filePath:string):Promise<string>{const {createReadStream}=await import("node:fs");const digest=createHash("sha256");await new Promise<void>((resolve,reject)=>{const stream=createReadStream(filePath);stream.on("data",chunk=>digest.update(chunk));stream.once("error",reject);stream.once("end",resolve);});return digest.digest("hex");}
async function main():Promise<void>{
 const root=await import("node:fs/promises").then(fs=>fs.realpath(process.env.CADAS_VIDEO_WORK_ROOT??"/work"));
 await mkdir(root,{recursive:true});
 const dir=await mkdtemp(path.join(root,"hyperframes-smoke-"));
 try{
  const image=path.join(dir,"slide.png"),audio=path.join(dir,"voice.wav"),logoSource=path.resolve(process.cwd(),"assets/branding/cadas-logo.png"),logo=path.join(dir,"cadas-logo.png"),output=path.join(root,"hyperframes-smoke.mp4");
  await copyFile(logoSource,logo);
  await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","lavfi","-i","color=c=0x18324a:s=1920x1080:r=30","-frames:v","1",image]);
  await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","lavfi","-i","sine=frequency=440:sample_rate=48000:duration=6","-ac","2","-c:a","pcm_s16le",audio]);
  const project={title:"CADAS HyperFrames Learning Template Smoke",width:1920,height:1080,fps:30,durationMs:6000,assets:[{id:"visual-1",kind:"image" as const,relativePath:"assets/visual-1.png",sha256:await hash(image),mimeType:"image/png"},{id:"voice-1",kind:"audio" as const,relativePath:"assets/voice-1.wav",sha256:await hash(audio),mimeType:"audio/wav"},{id:"cadas-brand-logo-v1",kind:"image" as const,relativePath:"assets/cadas-logo.png",sha256:await hash(logo),mimeType:"image/png"}],branding:{logoAssetId:"cadas-brand-logo-v1",website:"lescadas.net"},scenes:[{id:"scene-title",startMs:0,durationMs:2000,template:{kind:"title_card" as const,title:"CADAS",subtitle:"Belajar matematika"},audioAssetId:"voice-1",audioDurationMs:6000},{id:"scene-place-value",startMs:2000,durationMs:3000,template:{kind:"place_value" as const,title:"Nilai tempat",number:"10.000",positions:[{label:"Puluh ribuan",digit:"1",value:"10.000"},{label:"Ribuan",digit:"0",value:"0"},{label:"Ratusan",digit:"0",value:"0"},{label:"Puluhan",digit:"0",value:"0"},{label:"Satuan",digit:"0",value:"0"}],note:"Puluh ribuan membuka posisi kelima."}},{id:"scene-slide",startMs:5000,durationMs:1000,visualAssetId:"visual-1"}]};
  await renderHyperFramesVideo({project,assetFiles:[{id:"visual-1",path:image},{id:"voice-1",path:audio},{id:"cadas-brand-logo-v1",path:logo}],outputPath:output,workRoot:root});
  await run("ffmpeg",["-hide_banner","-loglevel","error","-y","-ss","3","-i",output,"-frames:v","1",path.join(root,"hyperframes-smoke-brand-proof.png")]);
  const evidence=await auditMediaFile(output);
  const report=auditRenderedMedia({expectedWidth:1920,expectedHeight:1080,expectedDurationMs:6000,probe:evidence.probe,fullDecodeSucceeded:evidence.fullDecodeSucceeded,blackFrameCount:evidence.blackFrameCount,frozenFrameCount:evidence.frozenFrameCount,audioPeakDbfs:evidence.audioPeakDbfs,audioSilenceRatio:evidence.audioSilenceRatio});
  if(!evidence.sha256||report.status!=="PASS")throw new Error("HyperFrames smoke MP4 failed CADAS post-render QA: "+JSON.stringify(report.findings));
  const smokeEvidence={status:"PASS",engine:"hyperframes",sha256:evidence.sha256,durationMs:Math.round(Number(evidence.probe.format?.duration)*1000),report};
  await writeFile(path.join(root,"hyperframes-smoke-report.json"),JSON.stringify(smokeEvidence,null,2)+"\n");
  process.stdout.write(JSON.stringify(smokeEvidence)+"\n");
 }finally{await rm(dir,{recursive:true,force:true});}
}
main().catch(error=>{process.stderr.write((error instanceof Error?error.stack:error)+"\n");process.exitCode=1;});
