export type HyperFramesAsset = { id:string; kind:"image"|"video"|"audio"; relativePath:string; sha256:string; mimeType:string };
export type HyperFramesCaption = { id:string; startMs:number; durationMs:number; text:string };
export type HyperFramesScene = { id:string; startMs:number; durationMs:number; visualAssetId:string; audioAssetId?:string; captions?:HyperFramesCaption[] };
export type HyperFramesProjectInput = { title:string; width:number; height:number; fps:number; durationMs:number; assets:HyperFramesAsset[]; scenes:HyperFramesScene[] };
export type HyperFramesProjectOutput = { indexHtml:string; manifestJson:string; durationMs:number };
const ID=/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/;
const HASH=/^[a-f0-9]{64}$/i;
function esc(s:string):string{return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function sec(ms:number):string{return (ms/1000).toFixed(3).replace(/0+$/,"").replace(/\.$/,"");}
function id(v:string,label:string):void{if(!ID.test(v))throw new Error(label+" must be a stable alphanumeric ID.");}
function assetPath(v:string):void{if(!v.startsWith("assets/")||v.startsWith("/")||v.includes("\\")||v.includes("\0")||v.split("/").some(p=>p===".."||p==="."||!p)||/^[a-z][a-z0-9+.-]*:/i.test(v))throw new Error("HyperFrames asset paths must be safe relative paths inside assets/.");}
function timing(start:number,duration:number,label:string,total:number):void{if(!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(duration)||duration<=0||start+duration>total)throw new Error(label+" has invalid timing or exceeds the composition duration.");}
/** Builds a deterministic declarative HyperFrames composition. Model-authored JS, remote URLs and mutable Canva thumbnails are never accepted. */
export function buildHyperFramesProject(input:HyperFramesProjectInput):HyperFramesProjectOutput{
 if(!input.title.trim())throw new Error("Project title is required.");
 if(!Number.isSafeInteger(input.width)||input.width<320||input.width>7680||!Number.isSafeInteger(input.height)||input.height<320||input.height>7680)throw new Error("Composition dimensions must be integers between 320 and 7680.");
 if(!Number.isSafeInteger(input.fps)||input.fps<24||input.fps>60)throw new Error("FPS must be an integer between 24 and 60.");
 if(!Number.isSafeInteger(input.durationMs)||input.durationMs<=0)throw new Error("Composition duration must be a positive integer.");
 if(!input.assets.length||!input.scenes.length)throw new Error("At least one scene and an asset registry are required.");
 const assets=new Map<string,HyperFramesAsset>();
 for(const a of input.assets){id(a.id,"Asset ID");assetPath(a.relativePath);if(!HASH.test(a.sha256))throw new Error("Asset "+a.id+" has an invalid SHA-256.");if(!a.mimeType.trim())throw new Error("Asset "+a.id+" is missing its MIME type.");if(assets.has(a.id))throw new Error("Duplicate asset ID: "+a.id);assets.set(a.id,a);}
 const seen=new Set<string>(),clips:string[]=[];
 for(const s of input.scenes){id(s.id,"Scene ID");if(seen.has(s.id))throw new Error("Duplicate scene ID: "+s.id);seen.add(s.id);timing(s.startMs,s.durationMs,"Scene "+s.id,input.durationMs);
  const visual=assets.get(s.visualAssetId);if(!visual||(visual.kind!=="image"&&visual.kind!=="video"))throw new Error("Scene "+s.id+" must reference a registered image or video asset.");
  const start=sec(s.startMs),duration=sec(s.durationMs);
  if(visual.kind==="image")clips.push('<img id="'+esc(s.id)+'" src="'+esc(visual.relativePath)+'" data-start="'+start+'" data-duration="'+duration+'" data-track-index="0" alt="" />');
  else clips.push('<video id="'+esc(s.id)+'" src="'+esc(visual.relativePath)+'" data-start="'+start+'" data-duration="'+duration+'" data-track-index="0" muted playsinline></video>');
  if(s.audioAssetId){const audio=assets.get(s.audioAssetId);if(!audio||audio.kind!=="audio")throw new Error("Scene "+s.id+" must reference a registered audio asset.");clips.push('<audio id="'+esc(s.id+"-audio")+'" src="'+esc(audio.relativePath)+'" data-start="'+start+'" data-duration="'+duration+'" data-track-index="10"></audio>');}
  for(const c of s.captions??[]){id(c.id,"Caption ID");timing(c.startMs,c.durationMs,"Caption "+c.id,input.durationMs);clips.push('<div id="'+esc(c.id)+'" data-composition-id="esc(c.id)" data-width="input.width" data-height="input.height" class="cadas-caption" data-start="'+sec(c.startMs)+'" data-duration="'+sec(c.durationMs)+'" data-track-index="20">'+esc(c.text)+'</div>');}
 }
 const html='<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(input.title)+'</title><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#101827;color:#fff;font-family:Inter,Arial,sans-serif}#root{position:relative;width:100%;height:100%;overflow:hidden}#root>img,#root>video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#101827}.cadas-caption{position:absolute;left:8%;right:8%;bottom:7%;padding:1.2rem 1.5rem;border-radius:1rem;background:rgba(10,18,32,.86);color:#fff;text-align:center;font-size:clamp(24px,3vw,48px);line-height:1.25;font-weight:650;z-index:30}</style></head><body><div id="root" data-composition-id="root" data-start="0" data-width="'+input.width+'" data-height="'+input.height+'" data-duration="'+sec(input.durationMs)+'">\n'+clips.join("\n")+'\n</div></body></html>\n';
 const manifest={schemaVersion:"cadas.hyperframes-project.v1",title:input.title,width:input.width,height:input.height,fps:input.fps,durationMs:input.durationMs,assets:[...assets.values()].map(({id,kind,relativePath,sha256,mimeType})=>({id,kind,relativePath,sha256:sha256.toLowerCase(),mimeType})),scenes:input.scenes};
 return{indexHtml:html,manifestJson:JSON.stringify(manifest,null,2)+"\n",durationMs:input.durationMs};
}
