import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { access, copyFile, lstat, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { buildHyperFramesProject, type HyperFramesProjectInput } from "../src/integrations/hyperframes.js";

export type HyperFramesLocalAsset = { id:string; path:string };
export type HyperFramesRenderOptions = {
  project:HyperFramesProjectInput;
  assetFiles:HyperFramesLocalAsset[];
  outputPath:string;
  workRoot?:string;
  signal?:AbortSignal;
};
async function hashFile(filePath:string):Promise<string>{
 const hash=createHash("sha256");
 await new Promise<void>((resolve,reject)=>{const stream=createReadStream(filePath);stream.on("data",chunk=>hash.update(chunk));stream.once("error",reject);stream.once("end",resolve);});
 return hash.digest("hex");
}
function inside(root:string,candidate:string):boolean{
 const relative=path.relative(root,candidate);
 return relative===""||(relative!==".."&&!relative.startsWith(".."+path.sep)&&!path.isAbsolute(relative));
}
async function checkedFile(root:string,filePath:string):Promise<string>{
 const absolute=path.resolve(filePath),info=await lstat(absolute);
 if(info.isSymbolicLink()||!info.isFile())throw new Error("HyperFrames input must be a regular non-symlink file.");
 const actual=await realpath(absolute);
 if(!inside(root,actual))throw new Error("HyperFrames input escapes the configured work root.");
 return actual;
}
function run(binary:string,args:string[],cwd:string,signal?:AbortSignal):Promise<void>{
 return new Promise((resolve,reject)=>{
  const child=spawn(binary,args,{cwd,stdio:"inherit",shell:false,signal,env:{...process.env,HYPERFRAMES_NO_WARM_CHECK:"1",PRODUCER_LOW_MEMORY_MODE:process.env.CADAS_HYPERFRAMES_LOW_MEMORY_MODE??"false"}});
  child.once("error",reject);
  child.once("exit",code=>code===0?resolve():reject(new Error("HyperFrames "+args[0]+" exited with code "+code)));
 });
}
export async function renderHyperFramesVideo(options:HyperFramesRenderOptions):Promise<{outputPath:string;durationMs:number;assetCount:number;compositionCount:number}>{
 const root=await realpath(path.resolve(options.workRoot??process.env.CADAS_VIDEO_WORK_ROOT??"/work"));
 const outputPath=path.resolve(options.outputPath),outputParent=await realpath(path.dirname(outputPath));
 if(!inside(root,outputParent))throw new Error("HyperFrames output must remain inside the configured work root.");
 try{await lstat(outputPath);throw new Error("HyperFrames output path already exists.");}catch(error){if(error instanceof Error&&!("code" in error))throw error;if((error as NodeJS.ErrnoException).code!=="ENOENT")throw error;}
 const projectDir=await mkdtemp(path.join(root,"hyperframes-"));
 try{
  await mkdir(path.join(projectDir,"assets"),{recursive:true});
  await mkdir(path.join(projectDir,"vendor"),{recursive:true});
  await mkdir(path.join(projectDir,"compositions"),{recursive:true});
  const localFiles=new Map(options.assetFiles.map(asset=>[asset.id,asset.path]));
  if(localFiles.size!==options.assetFiles.length)throw new Error("Duplicate local HyperFrames asset mapping.");
  for(const asset of options.project.assets){
   const source=localFiles.get(asset.id);
   if(!source)throw new Error("No local file was supplied for HyperFrames asset "+asset.id+".");
   const safeSource=await checkedFile(root,source);
   const actualHash=await hashFile(safeSource);
   if(actualHash!==asset.sha256.toLowerCase())throw new Error("HyperFrames asset checksum mismatch: "+asset.id);
   const relative=asset.relativePath;
   if(!relative.startsWith("assets/")||relative.split("/").some(part=>!part||part==="."||part==="..")||relative.includes("\\"))throw new Error("Unsafe HyperFrames project asset path.");
   const destination=path.resolve(projectDir,relative);
   if(!inside(projectDir,destination))throw new Error("HyperFrames project asset escapes its directory.");
   await mkdir(path.dirname(destination),{recursive:true});
   await copyFile(safeSource,destination);
  }
  const gsapPath=process.env.CADAS_GSAP_BUNDLE_PATH??"/app/vendor/gsap.min.js";
  await access(gsapPath);
  await copyFile(gsapPath,path.join(projectDir,"vendor","gsap.min.js"));
  const output=buildHyperFramesProject(options.project);
  await writeFile(path.join(projectDir,"index.html"),output.indexHtml,{flag:"wx"});
  await writeFile(path.join(projectDir,"cadas-manifest.json"),output.manifestJson,{flag:"wx"});
  for(const composition of output.compositionFiles){
   const relative=composition.relativePath;
   if(!relative.startsWith("compositions/")||relative.split("/").some(part=>!part||part==="."||part==="..")||relative.includes("\\"))throw new Error("Unsafe HyperFrames sub-composition path.");
   const destination=path.resolve(projectDir,relative);
   if(!inside(projectDir,destination))throw new Error("HyperFrames sub-composition escapes its project directory.");
   await mkdir(path.dirname(destination),{recursive:true});
   await writeFile(destination,composition.content,{flag:"wx"});
  }
  const cli=process.env.CADAS_HYPERFRAMES_BIN??"/app/node_modules/.bin/hyperframes";
  await access(cli);
  const timeoutMs=Number(process.env.CADAS_HYPERFRAMES_TIMEOUT_MS??900000);
  const timeout=AbortSignal.timeout(Number.isFinite(timeoutMs)&&timeoutMs>0?timeoutMs:900000);
  const signal=options.signal?AbortSignal.any([options.signal,timeout]):timeout;
  await run(cli,["check"],projectDir,signal);
  await run(cli,["render","--output",outputPath,"--fps",String(options.project.fps),"--quality","delivery","--workers","1","--no-low-memory-mode","--strict"],projectDir,signal);
  const result=await lstat(outputPath);
  if(!result.isFile()||result.size<=0)throw new Error("HyperFrames completed without producing a non-empty MP4.");
  return{outputPath,durationMs:output.durationMs,assetCount:options.project.assets.length,compositionCount:output.compositionFiles.length};
 }finally{
  await rm(projectDir,{recursive:true,force:true});
 }
}
