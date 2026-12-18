import { renderHyperFramesTemplate, type HyperFramesSceneTemplate } from "./hyperframes-templates.js";
export type HyperFramesCaption = { id:string; startMs:number; durationMs:number; text:string };
export type HyperFramesScene = { id:string; startMs:number; durationMs:number; visualAssetId?:string; template?:HyperFramesSceneTemplate; audioAssetId?:string; audioDurationMs?:number; captions?:HyperFramesCaption[] };
export type HyperFramesAsset = { id:string; kind:"image"|"video"|"audio"; relativePath:string; sha256:string; mimeType:string };
export type HyperFramesProjectInput = { title:string; width:number; height:number; fps:number; durationMs:number; assets:HyperFramesAsset[]; scenes:HyperFramesScene[]; branding?:{logoAssetId:string;website:string} };
export type HyperFramesCompositionFile = { relativePath:string; content:string };
export type HyperFramesProjectOutput = { indexHtml:string; manifestJson:string; durationMs:number; compositionFiles:HyperFramesCompositionFile[] };
const ID=/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/;
const HASH=/^[a-f0-9]{64}$/i;
function esc(s:string):string{return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function sec(ms:number):string{return (ms/1000).toFixed(3).replace(/0+$/,"").replace(/\.$/,"");}
function id(v:string,label:string):void{if(!ID.test(v))throw new Error(label+" must be a stable alphanumeric ID.");}
function assetPath(v:string):void{if(!v.startsWith("assets/")||v.startsWith("/")||v.includes("\\")||v.includes("\0")||v.split("/").some(p=>p===".."||p==="."||!p)||/^[a-z][a-z0-9+.-]*:/i.test(v))throw new Error("HyperFrames asset paths must be safe relative paths inside assets/.");}
function timing(start:number,duration:number,label:string,total:number):void{if(!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(duration)||duration<=0||start+duration>total)throw new Error(label+" has invalid timing or exceeds the composition duration.");}
/** Creates a deterministic HyperFrames root composition plus isolated sub-composition files for template scenes. */
export function buildHyperFramesProject(input:HyperFramesProjectInput):HyperFramesProjectOutput{
 if(!input.title.trim())throw new Error("Project title is required.");
 if(!Number.isSafeInteger(input.width)||input.width<320||input.width>7680||!Number.isSafeInteger(input.height)||input.height<320||input.height>7680)throw new Error("Composition dimensions must be integers between 320 and 7680.");
 if(!Number.isSafeInteger(input.fps)||input.fps<24||input.fps>60)throw new Error("FPS must be an integer between 24 and 60.");
 if(!Number.isSafeInteger(input.durationMs)||input.durationMs<=0)throw new Error("Composition duration must be a positive integer.");
 if(!input.scenes.length)throw new Error("At least one scene is required.");
 if(!input.assets.length&&input.scenes.some(scene=>!scene.template))throw new Error("Each scene must provide a trusted template or registered visual asset; asset-backed scenes require a non-empty asset registry.");
 const assets=new Map<string,HyperFramesAsset>();
 for(const a of input.assets){id(a.id,"Asset ID");assetPath(a.relativePath);if(!HASH.test(a.sha256))throw new Error("Asset "+a.id+" has an invalid SHA-256.");if(!a.mimeType.trim())throw new Error("Asset "+a.id+" is missing its MIME type.");if(assets.has(a.id))throw new Error("Duplicate asset ID: "+a.id);assets.set(a.id,a);}
 const seen=new Set<string>(),clips:string[]=[],rootTweens:string[]=[],compositionFiles:HyperFramesCompositionFile[]=[];
 if(input.branding){
  const logo=assets.get(input.branding.logoAssetId);
  if(!logo||logo.kind!=="image")throw new Error("Branding must reference a registered image logo asset.");
  if(!input.branding.website.trim()||input.branding.website.length>80)throw new Error("Branding website must be non-empty text within 80 characters.");
 }
 for(const s of input.scenes){
  id(s.id,"Scene ID");if(seen.has(s.id))throw new Error("Duplicate scene, audio or caption ID: "+s.id);seen.add(s.id);
  timing(s.startMs,s.durationMs,"Scene "+s.id,input.durationMs);
  const start=sec(s.startMs),duration=sec(s.durationMs);
  if(s.template&&s.visualAssetId)throw new Error("Scene "+s.id+" cannot combine a template and a visual asset.");
  if(s.template){
   const markup=renderHyperFramesTemplate(s.template);
   const selector="[data-composition-id='"+s.id+"']";
   const localTweens:string[]=[];
   localTweens.push('tl.fromTo("'+selector+' .cadas-template-heading",{opacity:0,y:28},{opacity:1,y:0,duration:0.45,ease:"power3.out"},0.15);');
   const hasCards=s.template.kind==="place_value"||s.template.kind==="decomposition"||s.template.kind==="comparison"||s.template.kind==="recap"||(s.template.kind==="checkpoint"&&Boolean(s.template.options?.length));
   if(hasCards)localTweens.push('tl.fromTo("'+selector+' .cadas-template-card",{opacity:0,y:24},{opacity:1,y:0,duration:0.45,stagger:0.12,ease:"power3.out"},0.25);');
   const composition='<template id="'+esc(s.id)+'-template"><div class="cadas-template-root" data-hold data-composition-id="'+esc(s.id)+'" data-width="'+input.width+'" data-height="'+input.height+'">'+markup+'<script>(function(){const tl=gsap.timeline({paused:true});'+localTweens.join("")+'tl.set({}, {}, '+duration+');window.__timelines=window.__timelines||{};window.__timelines["'+esc(s.id)+'"]=tl;})();</script></div></template>\n';
   compositionFiles.push({relativePath:"compositions/"+s.id+".html",content:composition});
   clips.push('<div id="'+esc(s.id)+'" data-composition-id="'+esc(s.id)+'" data-composition-src="compositions/'+esc(s.id)+'.html" data-start="'+start+'" data-duration="'+duration+'" data-track-index="0" data-width="'+input.width+'" data-height="'+input.height+'"></div>');
  }else{
   if(!s.visualAssetId)throw new Error("Scene "+s.id+" must provide a trusted template or registered visual asset.");
   const visual=assets.get(s.visualAssetId);if(!visual||(visual.kind!=="image"&&visual.kind!=="video"))throw new Error("Scene "+s.id+" must reference a registered image or video asset.");
   if(visual.kind==="image")clips.push('<img id="'+esc(s.id)+'" class="clip cadas-scene" src="'+esc(visual.relativePath)+'" data-start="'+start+'" data-duration="'+duration+'" data-track-index="0" alt="" />');
   else clips.push('<video id="'+esc(s.id)+'" class="clip cadas-scene" src="'+esc(visual.relativePath)+'" data-start="'+start+'" data-duration="'+duration+'" data-track-index="0" muted playsinline></video>');
   rootTweens.push('tl.fromTo("#'+s.id+'",{scale:1},{scale:1.055,duration:'+duration+',ease:"none"},'+start+');');
  }
  if(s.audioAssetId){
   const audioId=s.id+"-audio";if(seen.has(audioId))throw new Error("Duplicate scene, audio or caption ID: "+audioId);seen.add(audioId);
   const audio=assets.get(s.audioAssetId);if(!audio||audio.kind!=="audio")throw new Error("Scene "+s.id+" must reference a registered audio asset.");
   const audioDuration=s.audioDurationMs??s.durationMs;timing(s.startMs,audioDuration,"Audio for scene "+s.id,input.durationMs);
   clips.push('<audio id="'+esc(audioId)+'" src="'+esc(audio.relativePath)+'" data-start="'+start+'" data-duration="'+sec(audioDuration)+'" data-track-index="10"></audio>');
  }
  for(const caption of s.captions??[]){
   id(caption.id,"Caption ID");if(seen.has(caption.id))throw new Error("Duplicate scene, audio or caption ID: "+caption.id);seen.add(caption.id);
   timing(caption.startMs,caption.durationMs,"Caption "+caption.id,input.durationMs);
   clips.push('<div id="'+esc(caption.id)+'" class="clip cadas-caption" data-start="'+sec(caption.startMs)+'" data-duration="'+sec(caption.durationMs)+'" data-track-index="20">'+esc(caption.text)+'</div>');
   rootTweens.push('tl.fromTo("#'+caption.id+'",{opacity:0,y:28},{opacity:1,y:0,duration:0.35,ease:"power3.out"},'+sec(caption.startMs)+');');
  }
 }
 if(input.branding){
  const logo=assets.get(input.branding.logoAssetId)!;
  const logoClipId="cadas-brand-logo-overlay",siteClipId="cadas-brand-site-overlay";
  if(seen.has(logoClipId)||seen.has(siteClipId))throw new Error("Scene IDs cannot collide with CADAS branding overlay IDs.");
  clips.push('<img id="'+logoClipId+'" class="clip cadas-brand-logo" src="'+esc(logo.relativePath)+'" data-start="0" data-duration="'+sec(input.durationMs)+'" data-track-index="30" alt="CADAS logo" />');
  clips.push('<div id="'+siteClipId+'" class="clip cadas-brand-site" data-start="0" data-duration="'+sec(input.durationMs)+'" data-track-index="31">'+esc(input.branding.website)+'</div>');
 }
 const html='<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width='+input.width+', height='+input.height+'"><title>'+esc(input.title)+'</title><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#101827;color:#fff;font-family:Inter,Arial,sans-serif}.clip{visibility:hidden}#root{position:relative;width:100%;height:100%;overflow:hidden;background:#101827}.cadas-scene{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform-origin:center center;background:#101827}.cadas-template-root{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:5.5%;overflow:hidden;background:radial-gradient(circle at 88% 15%,rgba(255,212,59,.32),transparent 28%),linear-gradient(135deg,#f5f8ff 0%,#e8f1ff 58%,#fff7d6 100%);color:#0b2c58}.cadas-template-content{position:relative;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:28px}.cadas-template-title{align-items:flex-start;justify-content:center}.cadas-template-eyebrow{display:inline-flex;align-self:flex-start;padding:10px 18px;border-radius:999px;background:#ffd43b;color:#0b2c58;font-size:clamp(28px,1.5vw,32px);font-weight:800;letter-spacing:.08em}.cadas-template-heading{margin:0;color:#0b2c58;font-size:clamp(40px,5vw,88px);font-weight:850;line-height:1.04;max-width:90%}.cadas-template-subtitle{margin:0;color:#124a82;font-size:clamp(22px,2.2vw,38px);line-height:1.25;max-width:80%}.cadas-template-number{align-self:flex-start;padding:14px 24px;border-radius:18px;background:#124a82;color:#fff;font-size:clamp(30px,3.6vw,64px);font-weight:850}.cadas-template-topline{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}.cadas-template-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px;align-items:stretch}.cadas-template-card{border:3px solid rgba(18,74,130,.16);border-radius:24px;background:#fff;padding:24px;box-shadow:0 14px 28px rgba(11,44,88,.10);color:#0b2c58}.cadas-place-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:190px}.cadas-place-label{font-size:clamp(28px,1.6vw,34px);font-weight:750;color:#124a82}.cadas-place-digit{font-size:clamp(56px,6vw,104px);line-height:1;font-weight:900}.cadas-place-value{font-size:clamp(18px,1.6vw,29px);font-weight:700}.cadas-template-note{margin:0;padding:18px 24px;border-left:8px solid #ffd43b;border-radius:0 16px 16px 0;background:rgba(255,255,255,.82);color:#0b2c58;font-size:clamp(18px,1.65vw,30px);line-height:1.25;font-weight:650}.cadas-template-equation{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap}.cadas-equation-term{font-size:clamp(28px,3.2vw,58px);font-weight:850}.cadas-equation-plus{font-size:clamp(28px,3.2vw,58px);font-weight:850;color:#124a82}.cadas-comparison-grid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.cadas-comparison-number{text-align:center;font-size:clamp(34px,4vw,72px);font-weight:900;display:flex;align-items:center;justify-content:center;min-height:150px}.cadas-template-story{flex-direction:row;align-items:center;gap:40px}.cadas-template-avatar{width:180px;height:180px;flex:0 0 180px;border-radius:50%;display:grid;place-items:center;background:#ffd43b;border:10px solid #fff;color:#124a82;font-size:100px;font-weight:900;box-shadow:0 18px 35px rgba(11,44,88,.16)}.cadas-template-story-copy{display:flex;flex-direction:column;gap:24px}.cadas-template-story-copy .cadas-template-heading{font-size:clamp(34px,4vw,68px);line-height:1.15}.cadas-template-prompt{margin:0;padding:28px 34px;border-radius:24px;background:#fff;color:#0b2c58;font-size:clamp(32px,3.5vw,60px);font-weight:850;line-height:1.2;box-shadow:0 14px 28px rgba(11,44,88,.1)}.cadas-template-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.cadas-template-option{font-size:clamp(20px,2vw,34px);font-weight:700}.cadas-template-option span{color:#124a82;font-weight:900}.cadas-recap-grid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.cadas-recap-card{display:flex;flex-direction:column;gap:12px}.cadas-recap-number{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#ffd43b;color:#0b2c58;font-weight:900;font-size:28px}.cadas-recap-card strong{font-size:clamp(20px,1.8vw,32px)}.cadas-recap-card p{margin:0;font-size:clamp(16px,1.4vw,24px);line-height:1.25}.cadas-brand-logo{position:absolute;left:3.2%;bottom:2.5%;width:11%;height:7%;padding:6px 12px;box-sizing:border-box;border-radius:14px;background:rgba(255,255,255,.94);object-fit:contain;z-index:40}.cadas-brand-site{position:absolute;right:3.2%;bottom:2.5%;padding:10px 18px;border-radius:999px;background:rgba(255,255,255,.94);color:#0b2c58;font-size:clamp(28px,1.5vw,32px);font-weight:850;z-index:40;box-sizing:border-box}.cadas-caption{position:absolute;left:8%;right:8%;bottom:7%;padding:1.2rem 1.5rem;border-radius:1rem;background:rgba(10,18,32,.88);color:#fff;text-align:center;font-size:clamp(24px,3vw,48px);line-height:1.25;font-weight:650;z-index:30;box-sizing:border-box}</style></head><body><div id="root" data-composition-id="root" data-width="'+input.width+'" data-height="'+input.height+'" data-duration="'+sec(input.durationMs)+'" style="position:relative;width:'+input.width+'px;height:'+input.height+'px;overflow:hidden">\n'+clips.join("\n")+'\n</div><script src="./vendor/gsap.min.js"></script><script>(function(){const tl=gsap.timeline({paused:true});'+rootTweens.join("")+'tl.set({}, {}, '+sec(input.durationMs)+');window.__timelines=window.__timelines||{};window.__timelines["root"]=tl;})();</script></body></html>\n';
 const manifest={schemaVersion:"cadas.hyperframes-project.v1",title:input.title,width:input.width,height:input.height,fps:input.fps,durationMs:input.durationMs,assets:[...assets.values()].map(({id,kind,relativePath,sha256,mimeType})=>({id,kind,relativePath,sha256:sha256.toLowerCase(),mimeType})),scenes:input.scenes,branding:input.branding};
 return{indexHtml:html,manifestJson:JSON.stringify(manifest,null,2)+"\n",durationMs:input.durationMs,compositionFiles};
}
