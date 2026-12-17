import { createHash } from "node:crypto";

export type CanvaExportPage = { pageNumber:number; bytes:Uint8Array; sha256:string; byteSize:number; mimeType:"image/png" };
export type CanvaExportResult = { designId:string; exportJobId:string; pages:CanvaExportPage[] };
type CanvaExportJob = { id?:string; status?:"in_progress"|"success"|"failed"; urls?:string[]; error?:{code?:string;message?:string} };
type CanvaExportResponse = { job?:CanvaExportJob };
export type CanvaFetch = typeof fetch;
export type CanvaTokenProvider = () => Promise<string>;
export type CanvaAuthConfig = { accessToken?:string; clientId?:string; clientSecret?:string; serviceScopes?:string };
function sha256(bytes:Uint8Array):string{return createHash("sha256").update(bytes).digest("hex");}
function safeCanvaDownloadUrl(value:string):URL{
 let url:URL;try{url=new URL(value);}catch{throw new Error("Canva export returned an invalid download URL.");}
 if(url.protocol!=="https:"||url.username||url.password||!(url.hostname==="canva.com"||url.hostname.endsWith(".canva.com")))throw new Error("Canva export download URL is outside the approved HTTPS Canva domain.");
 return url;
}
async function jsonResponse<T>(response:Response,label:string):Promise<T>{
 if(!response.ok)throw new Error(label+" failed with HTTP "+response.status+".");
 try{return await response.json() as T;}catch{throw new Error(label+" returned invalid JSON.");}
}
function abortSignal(signal?:AbortSignal):AbortSignal{return signal?AbortSignal.any([signal,AbortSignal.timeout(30_000)]):AbortSignal.timeout(30_000);}
function delay(ms:number,signal?:AbortSignal):Promise<void>{
 return new Promise((resolve,reject)=>{if(signal?.aborted){reject(signal.reason??new Error("Canva export cancelled."));return;}const timer=setTimeout(resolve,ms);signal?.addEventListener("abort",()=>{clearTimeout(timer);reject(signal.reason??new Error("Canva export cancelled."));},{once:true});});
}

/** Supports a user access token or Canva service-app client credentials. Service apps must have access to the target team/design. */
export function createCanvaAccessTokenProvider(config:CanvaAuthConfig,fetcher:CanvaFetch=fetch):CanvaTokenProvider{
 const staticToken=config.accessToken?.trim();
 const clientId=config.clientId?.trim(),clientSecret=config.clientSecret?.trim();
 if(!staticToken&&(!clientId||!clientSecret))throw new Error("Configure CANVA_ACCESS_TOKEN or Canva service-app client credentials.");
 let cachedToken:string|undefined,expiresAt=0;
 return async()=>{
  if(staticToken)return staticToken;
  if(cachedToken&&Date.now()<expiresAt-60_000)return cachedToken;
  const credentials=Buffer.from(clientId+":"+clientSecret).toString("base64");
  const body=new URLSearchParams({grant_type:"client_credentials",scope:config.serviceScopes?.trim()||"service:design:content:read"});
  const response=await fetcher("https://api.canva.com/rest/v1/oauth/token",{method:"POST",headers:{authorization:"Basic "+credentials,"content-type":"application/x-www-form-urlencoded"},body,signal:AbortSignal.timeout(30_000)});
  const payload=await jsonResponse<{access_token?:string;expires_in?:number}>(response,"Canva OAuth token request");
  if(!payload.access_token||!Number.isFinite(payload.expires_in)||payload.expires_in!<=0)throw new Error("Canva OAuth response is missing a valid access token or expiry.");
  cachedToken=payload.access_token;expiresAt=Date.now()+payload.expires_in!*1000;return cachedToken;
 };
}

export class CanvaExportClient{
 private readonly fetcher:CanvaFetch;
 private readonly pollIntervalMs:number;
 private readonly maxWaitMs:number;
 private readonly maxPageBytes:number;
 constructor(private readonly getAccessToken:CanvaTokenProvider,options:{fetcher?:CanvaFetch;pollIntervalMs?:number;maxWaitMs?:number;maxPageBytes?:number}={}){
  this.fetcher=options.fetcher??fetch;this.pollIntervalMs=options.pollIntervalMs??1500;this.maxWaitMs=options.maxWaitMs??120_000;this.maxPageBytes=options.maxPageBytes??40*1024*1024;
 }
 async exportPngPages(designId:string,pageNumbers:number[],signal?:AbortSignal):Promise<CanvaExportResult>{
  if(!/^D[a-zA-Z0-9_-]{10}$/.test(designId))throw new Error("Canva design ID is invalid.");
  if(!pageNumbers.length||new Set(pageNumbers).size!==pageNumbers.length||pageNumbers.some(n=>!Number.isSafeInteger(n)||n<1))throw new Error("Canva page numbers must be unique positive integers.");
  const orderedPages=[...pageNumbers].sort((a,b)=>a-b);
  const token=await this.getAccessToken();
  const create=await this.fetcher("https://api.canva.com/rest/v1/exports",{method:"POST",headers:{authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify({design_id:designId,format:{type:"png",pages:orderedPages}}),signal:abortSignal(signal)});
  const created=await jsonResponse<CanvaExportResponse>(create,"Canva export creation");
  const job=created.job;if(!job?.id)throw new Error("Canva export response is missing its job ID.");
  const deadline=Date.now()+this.maxWaitMs;let current=job;
  while(current.status==="in_progress"||!current.status){
   if(Date.now()>=deadline)throw new Error("Canva export job timed out before completion.");
   await delay(this.pollIntervalMs,signal);
   const statusResponse=await this.fetcher("https://api.canva.com/rest/v1/exports/"+encodeURIComponent(job.id),{headers:{authorization:"Bearer "+await this.getAccessToken()},signal:abortSignal(signal)});
   current=(await jsonResponse<CanvaExportResponse>(statusResponse,"Canva export status")).job??{};
  }
  if(current.status==="failed")throw new Error("Canva export failed: "+(current.error?.code??"unknown")+" "+(current.error?.message??""));
  if(current.status!=="success"||!Array.isArray(current.urls)||current.urls.length!==orderedPages.length)throw new Error("Canva export completed without one PNG download URL per requested page.");
  const pages:CanvaExportPage[]=[];
  for(let index=0;index<current.urls.length;index++){
   const url=safeCanvaDownloadUrl(current.urls[index]);
   const response=await this.fetcher(url,{signal:abortSignal(signal),redirect:"follow"});
   if(!response.ok)throw new Error("Canva page export download failed with HTTP "+response.status+".");
   const finalUrl=safeCanvaDownloadUrl(response.url||url.toString());
   if(!finalUrl.hostname.endsWith("canva.com")&&!finalUrl.hostname.endsWith(".canva.com"))throw new Error("Canva export download redirected outside Canva.");
   const contentType=(response.headers.get("content-type")??"").split(";")[0].trim().toLowerCase();
   if(contentType!=="image/png")throw new Error("Canva page export is not a PNG (received "+(contentType||"unknown content type")+").");
   const bytes=new Uint8Array(await response.arrayBuffer());
   if(bytes.byteLength<8||bytes.byteLength>this.maxPageBytes)throw new Error("Canva PNG export has an invalid or excessive byte size.");
   if(bytes[0]!==137||bytes[1]!==80||bytes[2]!==78||bytes[3]!==71||bytes[4]!==13||bytes[5]!==10||bytes[6]!==26||bytes[7]!==10)throw new Error("Canva export response does not contain a valid PNG signature.");
   pages.push({pageNumber:orderedPages[index],bytes,sha256:sha256(bytes),byteSize:bytes.byteLength,mimeType:"image/png"});
  }
  return{designId,exportJobId:job.id,pages};
 }
}
