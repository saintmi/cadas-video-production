import { CanvaExportClient, createCanvaAccessTokenProvider } from "../src/integrations/canva-export.js";
import { S3ObjectStorage } from "./object-storage.js";

function required(name:string):string{const value=process.env[name]?.trim();if(!value)throw new Error("Missing required configuration: "+name);return value;}
function parsePages(value:string):number[]{const pages=value.split(",").map(part=>Number(part.trim()));if(!pages.length||pages.some(page=>!Number.isSafeInteger(page)||page<1)||new Set(pages).size!==pages.length)throw new Error("Pages must be a comma-separated list of unique positive integers.");return pages;}
function safePrefix(value:string):string{if(!value||value.startsWith("/")||value.split("/").some(part=>!part||part==="."||part==="..")||value.includes("\\"))throw new Error("Canva export prefix is unsafe.");return value;}
async function main():Promise<void>{
 const designId=process.argv[2],pageArg=process.argv[3],prefixArg=process.argv[4];
 if(!designId||!pageArg)throw new Error("Usage: node canva-export-import.js <CANVA_DESIGN_ID> <PAGE_NUMBERS_CSV> [S3_KEY_PREFIX]");
 const getAccessToken=createCanvaAccessTokenProvider({
  accessToken:process.env.CANVA_ACCESS_TOKEN,
  clientId:process.env.CANVA_CLIENT_ID,
  clientSecret:process.env.CANVA_CLIENT_SECRET,
  serviceScopes:process.env.CANVA_SERVICE_SCOPES
 });
 const client=new CanvaExportClient(getAccessToken,{pollIntervalMs:Number(process.env.CANVA_EXPORT_POLL_MS??1500),maxWaitMs:Number(process.env.CANVA_EXPORT_TIMEOUT_MS??120000)});
 const exported=await client.exportPngPages(designId,parsePages(pageArg));
 const storage=new S3ObjectStorage({
  endpoint:required("OBJECT_STORAGE_ENDPOINT"),
  bucket:required("OBJECT_STORAGE_BUCKET"),
  region:process.env.OBJECT_STORAGE_REGION||"us-east-1",
  accessKey:required("OBJECT_STORAGE_ACCESS_KEY"),
  secretKey:required("OBJECT_STORAGE_SECRET_KEY")
 });
 const prefix=safePrefix(prefixArg??"canva/"+designId);
 const assets=[];
 for(const page of exported.pages){
  const key=prefix+"/page-"+String(page.pageNumber).padStart(4,"0")+"-"+page.sha256+".png";
  const uploaded=await storage.uploadBytes(page.bytes,key,page.mimeType);
  assets.push({id:"canva-"+designId+"-page-"+page.pageNumber,designId,exportJobId:exported.exportJobId,pageNumber:page.pageNumber,uri:uploaded.uri,sha256:uploaded.sha256,mimeType:page.mimeType,byteSize:uploaded.byteSize});
 }
 process.stdout.write(JSON.stringify({status:"IMPORTED_CANDIDATE_ASSETS",designId,exportJobId:exported.exportJobId,assets},null,2)+"\n");
}
main().catch(error=>{process.stderr.write((error instanceof Error?error.stack:error)+"\n");process.exitCode=1;});
