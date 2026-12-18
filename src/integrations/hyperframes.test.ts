import{describe,expect,it}from"vitest";
import{buildHyperFramesProject,type HyperFramesProjectInput}from"./hyperframes";
const hash="a".repeat(64);
const fixture:HyperFramesProjectInput={title:"CADAS Aljabar",width:1920,height:1080,fps:30,durationMs:8000,assets:[{id:"bg",kind:"image",relativePath:"assets/bg.png",sha256:hash,mimeType:"image/png"},{id:"voice",kind:"audio",relativePath:"assets/voice.wav",sha256:hash,mimeType:"audio/wav"}],scenes:[{id:"intro",startMs:0,durationMs:8000,visualAssetId:"bg",audioAssetId:"voice",audioDurationMs:7800,captions:[{id:"cap1",startMs:1000,durationMs:2500,text:"Mengenal bentuk aljabar"}]}]};
describe("HyperFrames composition adapter",()=>{
 it("builds deterministic seekable composition, local GSAP runtime and manifest",()=>{const a=buildHyperFramesProject(fixture),b=buildHyperFramesProject(fixture);expect(a.indexHtml).toBe(b.indexHtml);expect(a.manifestJson).toBe(b.manifestJson);expect(a.indexHtml).toContain('data-composition-id="root"');expect(a.indexHtml).toContain('data-duration="8"');expect(a.indexHtml).toContain('class="clip cadas-scene"');expect(a.indexHtml).toContain('src="assets/bg.png"');expect(a.indexHtml).toContain('src="assets/voice.wav"');expect(a.indexHtml).toContain('src="./vendor/gsap.min.js"');expect(a.indexHtml).toContain('window.__timelines["root"]=tl');expect(a.indexHtml).toContain('data-composition-id="root" data-width="1920" data-height="1080"');expect(a.indexHtml).toContain(".clip{visibility:hidden}");expect(a.indexHtml).toContain('data-duration="7.8"');});
 it("escapes title and caption content",()=>{const r=buildHyperFramesProject({...fixture,title:'<script>alert("x")</script>',scenes:[{...fixture.scenes[0],captions:[{id:"cap1",startMs:0,durationMs:1000,text:"<img src=x>"}]}]});expect(r.indexHtml).not.toContain("<title><script>");expect(r.indexHtml).toContain("&lt;script&gt;");expect(r.indexHtml).toContain("&lt;img");});
 it("rejects remote and traversal paths",()=>{for(const p of ["https://cdn.test/a.png","../secret.png","assets/../../secret.png","/tmp/a.png"])expect(()=>buildHyperFramesProject({...fixture,assets:[{...fixture.assets[0],relativePath:p}],scenes:[{...fixture.scenes[0],audioAssetId:undefined}]})).toThrow("safe relative paths");});
 it("rejects missing/wrong-kind assets, bad hashes and invalid timing",()=>{expect(()=>buildHyperFramesProject({...fixture,scenes:[{...fixture.scenes[0],visualAssetId:"missing"}]})).toThrow("registered image or video");expect(()=>buildHyperFramesProject({...fixture,scenes:[{...fixture.scenes[0],audioAssetId:"bg"}]})).toThrow("registered audio asset");expect(()=>buildHyperFramesProject({...fixture,assets:[{...fixture.assets[0],sha256:"bad"}]})).toThrow("invalid SHA-256");expect(()=>buildHyperFramesProject({...fixture,scenes:[{...fixture.scenes[0],startMs:7000,durationMs:2000}]})).toThrow("exceeds the composition duration");});
 it("does not silently trim audio beyond the master timeline",()=>expect(()=>buildHyperFramesProject({...fixture,scenes:[{...fixture.scenes[0],audioDurationMs:9000}]})).toThrow("Audio for scene intro"));
 it("rejects duplicate caption identifiers",()=>expect(()=>buildHyperFramesProject({...fixture,scenes:[{...fixture.scenes[0],captions:[{id:"intro",startMs:0,durationMs:1000,text:"dup"}]}]})).toThrow("Duplicate scene, audio or caption ID"));
});

describe("HyperFrames template-backed scenes",()=>{
 it("builds a scene without Canva or image assets from a trusted learning template",()=>{
  const result=buildHyperFramesProject({title:"CADAS Grade 4",width:1920,height:1080,fps:30,durationMs:6000,assets:[],scenes:[{id:"place-value",startMs:0,durationMs:6000,template:{kind:"place_value",title:"Nilai tempat",number:"10.000",positions:[{label:"Puluh ribuan",digit:"1",value:"10.000"},{label:"Ribuan",digit:"0",value:"0"},{label:"Ratusan",digit:"0",value:"0"},{label:"Puluhan",digit:"0",value:"0"},{label:"Satuan",digit:"0",value:"0"}]}}]});
  expect(result.indexHtml).toContain('data-composition-src="compositions/place-value.html"');expect(result.indexHtml).toContain('data-composition-id="root" data-width="1920" data-height="1080"');expect(result.indexHtml).toContain('window.__timelines["root"]=tl');expect(result.compositionFiles).toHaveLength(1);expect(result.compositionFiles[0].relativePath).toBe("compositions/place-value.html");expect(result.compositionFiles[0].content).toContain("Puluh ribuan");expect(result.compositionFiles[0].content).toContain("data-hold");expect(result.indexHtml).toContain(".cadas-place-label{font-size:clamp(28px,1.6vw,34px)");expect(result.compositionFiles[0].content).toContain('window.__timelines["place-value"]=tl');expect(result.compositionFiles[0].content).toContain('[data-composition-id=\'place-value\'] .cadas-template-heading');expect(result.manifestJson).toContain('"kind": "place_value"');
 });
 it("rejects a scene that has neither a template nor a visual asset",()=>expect(()=>buildHyperFramesProject({title:"bad",width:640,height:360,fps:30,durationMs:1000,assets:[],scenes:[{id:"empty",startMs:0,durationMs:1000}]})).toThrow("trusted template or registered visual asset"));
 it("rejects mixing a template with an untrusted visual asset reference",()=>expect(()=>buildHyperFramesProject({title:"bad",width:640,height:360,fps:30,durationMs:1000,assets:[{id:"bg",kind:"image",relativePath:"assets/bg.png",sha256:"a".repeat(64),mimeType:"image/png"}],scenes:[{id:"mixed",startMs:0,durationMs:1000,visualAssetId:"bg",template:{kind:"title_card",title:"Hello"}}]})).toThrow("cannot combine a template and a visual asset"));
});

describe("CADAS branding overlay",()=>{
 it("pins the official logo asset and renders the lescadas.net lockup over the whole timeline",()=>{
  const result=buildHyperFramesProject({title:"Branded lesson",width:1920,height:1080,fps:30,durationMs:4000,assets:[{id:"logo",kind:"image",relativePath:"assets/cadas-logo.png",sha256:"b".repeat(64),mimeType:"image/png"}],scenes:[{id:"intro",startMs:0,durationMs:4000,template:{kind:"title_card",title:"CADAS"}}],branding:{logoAssetId:"logo",website:"lescadas.net"}});
  expect(result.indexHtml).toContain('src="assets/cadas-logo.png"');
  expect(result.indexHtml).toContain('data-track-index="30"');
  expect(result.indexHtml).toContain("lescadas.net");
  expect(result.indexHtml).toContain(".cadas-brand-logo");
  expect(result.manifestJson).toContain('"website": "lescadas.net"');
 });
 it("rejects missing or non-image logo assets",()=>{
  const base={title:"bad",width:640,height:360,fps:30,durationMs:1000,assets:[],scenes:[{id:"intro",startMs:0,durationMs:1000,template:{kind:"title_card" as const,title:"CADAS"}}]};
  expect(()=>buildHyperFramesProject({...base,branding:{logoAssetId:"missing",website:"lescadas.net"}})).toThrow("registered image logo asset");
 });
});

describe("HyperFrames recap readability",()=>{
 it("keeps ordered recap numerals above the mobile text floor",()=>{
  const result=buildHyperFramesProject({title:"Recap",width:1920,height:1080,fps:30,durationMs:8000,assets:[],scenes:[{id:"recap",startMs:0,durationMs:8000,template:{kind:"recap",title:"Ringkasan",steps:[{label:"Baca",description:"Kenali informasi penting."},{label:"Periksa",description:"Pastikan jawaban masuk akal."}]}}]});
  expect(result.indexHtml).toMatch(/\.cadas-recap-number\{[^}]*font-size:28px\}/);expect(result.indexHtml).toMatch(/\.cadas-recap-card p\{[^}]*font-size:clamp\(28px,1\.4vw,32px\)/);
 });
});
