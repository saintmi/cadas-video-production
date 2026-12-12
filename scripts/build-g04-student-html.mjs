import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const chapterCodes = Array.from({ length: 9 }, (_, index) => `G04-M${String(index + 1).padStart(2, "0")}`);
const esc = (value) => String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
const extract = (text, pattern, fallback = "") => text.match(pattern)?.[1]?.trim() ?? fallback;

for (const code of chapterCodes) {
  const slug = code.toLowerCase();
  const chapterDir = path.join(root, slug);
  const sourcePath = path.join(chapterDir, "outputs/production/PRODUCTION-PACKAGE.md");
  const source = fs.readFileSync(sourcePath, "utf8");
  const title = extract(source, /^# (.+)$/m, code);
  const scope = extract(source, /^Scope: (.+)$/m, "Materi sesuai dossier akademik.");
  const rawPath = path.join(chapterDir, "raw-materials.md");
  const raw = fs.readFileSync(rawPath, "utf8");
  const learningText = extract(raw, /^## 2\\.[^\\n]*\\n([\\s\\S]*?)(?=^## 3\\.)/m, "");
  const safeLearningText = learningText
    .replace(/^\\*\\*Keamanan materi guru:\\*\\*.*$/gm, "")
    .replace(/\\*\\*/g, "")
    .trim();
  const checkpointHeading = source.search(/^## Checkpoint(?:s| prompts)[^\n]*\n/im);
  const checkpointSection = checkpointHeading >= 0 ? source.slice(checkpointHeading).split(/\n## /, 2)[0] : "";
  const checkpoints = [...checkpointSection.matchAll(/^\d+\.\s+(.+)$/gm)].map((match, index) => ({ id: `cp-${index + 1}`, prompt: match[1].replace(/^[“"]|[”"]$/g, "").trim() }));
  const htmlPath = path.join(chapterDir, "outputs/student-html/index.html");
  fs.mkdirSync(path.dirname(htmlPath), { recursive: true });
  const payload = JSON.stringify({ code, title, scope, checkpoints });
  const learningHtml = `<pre class="material">${esc(safeLearningText)}</pre>`;
  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>${esc(title)} | CADAS</title>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#172333;background:#f4f7fa}
*{box-sizing:border-box}body{margin:0;padding:20px}.wrap{max-width:920px;margin:auto}
header{display:flex;justify-content:space-between;gap:12px;align-items:center;border-bottom:1px solid #d6e0e8;padding:12px 0}
.brand{font-weight:850;letter-spacing:.12em;color:#17547c;font-size:13px}
main{padding:22px 0}h1{font-size:clamp(25px,4vw,38px);line-height:1.15;margin:12px 0}
.panel{background:white;border:1px solid #dce4eb;border-radius:16px;padding:20px;margin:18px 0}
label{display:block;font-weight:650;margin:12px 0}input,textarea{display:block;width:100%;font:inherit;padding:12px;border:1px solid #aebdca;border-radius:9px;margin-top:7px}
button{font:inherit;font-weight:700;border:0;border-radius:9px;padding:12px 18px;background:#17547c;color:white;cursor:pointer}
button.secondary{background:#e8eef3;color:#203448}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #e0a52b;outline-offset:2px}
.muted{color:#5d6e7e}.progress{height:9px;background:#e4ebf0;border-radius:9px;overflow:hidden}.progress span{display:block;height:100%;width:0;background:#237c69}
.question{border-top:1px solid #e1e7ed;padding:16px 0}.question h3{font-size:17px}.material{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.65;margin:0}.material-panel{background:#fff;border:1px solid #dce4eb;border-radius:16px;padding:20px;margin:18px 0}
.status{min-height:24px;color:#17547c}.actions{display:flex;gap:10px;flex-wrap:wrap}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
</style></head>
<body><div class="wrap">
<header><span class="brand">CADAS · MATEMATIKA REGULER</span><span id="progressText" class="muted">Belum dimulai</span></header>
<main>
<p class="muted">${esc(code)} · Kelas 4 SD</p><h1>${esc(title.replace(/^G04-M\d+ — /,""))}</h1>
<section class="panel"><h2>Misi belajar</h2><p>${esc(scope)}</p><p class="muted">Isi identitas agar progres tersimpan terpisah pada perangkat ini. Jawaban terbuka direkam untuk dibahas bersama guru; halaman ini tidak memberi nilai otomatis.</p>
<label>Nama siswa<input id="studentName" maxlength="100" autocomplete="name" required></label>
<label>Kelas<input id="studentClass" maxlength="60" required></label><button id="start">Mulai / Lanjutkan</button></section>
<section id="lesson" hidden>
<section class="material-panel"><h2>Materi inti siswa</h2>${learningHtml}</section>
<div class="panel"><h2>Video pembelajaran</h2><p class="muted">Video final akan ditambahkan setelah ekspor Canva, narasi Charon, sinkronisasi subtitle dan audit render selesai. Materi latihan di bawah tetap dapat digunakan tanpa video.</p></div>
<section class="panel"><h2>Checkpoint pemahaman</h2><div class="progress"><span id="bar"></span></div><p id="count" class="muted"></p><div id="questions"></div><div class="actions"><button id="save">Simpan jawaban</button><button id="reset" class="secondary">Reset progres siswa ini</button></div><p id="status" class="status" role="status" aria-live="polite"></p></section>
</section>
</main></div>
<script>
const data=${payload};
const $=id=>document.getElementById(id);
let key="",state={answers:{}};
function render(){const done=data.checkpoints.filter(q=>(state.answers[q.id]||"").trim()).length;$("bar").style.width=(data.checkpoints.length?done/data.checkpoints.length*100:0)+"%";$("count").textContent=done+" dari "+data.checkpoints.length+" checkpoint sudah diisi.";$("progressText").textContent=done+"/"+data.checkpoints.length+" checkpoint";}
$("start").addEventListener("click",()=>{const name=$("studentName").value.trim(),cls=$("studentClass").value.trim();if(!name||!cls){$("status").textContent="Nama dan kelas wajib diisi.";return;}key="cadas-g04:"+data.code+":"+encodeURIComponent(name)+":"+encodeURIComponent(cls);try{state=JSON.parse(localStorage.getItem(key)||"null")||{answers:{}};}catch{state={answers:{}};}$("lesson").hidden=false;$("questions").innerHTML=data.checkpoints.map((q,i)=>'<div class="question"><h3>Checkpoint '+(i+1)+'</h3><p>'+q.prompt.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))+'</p><label for="'+q.id+'">Jawaban dan alasanmu</label><textarea id="'+q.id+'" rows="3" maxlength="1000"></textarea></div>').join("");for(const q of data.checkpoints)$(q.id).value=state.answers[q.id]||"";render();$("status").textContent="Progres untuk "+name+" · "+cls+" dimuat.";});
$("save").addEventListener("click",()=>{if(!key)return;for(const q of data.checkpoints)state.answers[q.id]=$(q.id).value.trim();try{localStorage.setItem(key,JSON.stringify({answers:state.answers,updatedAt:new Date().toISOString()}));$("status").textContent="Jawaban tersimpan pada perangkat ini. Guru perlu meninjau kualitas alasan.";render();}catch{$("status").textContent="Penyimpanan lokal tidak tersedia pada browser ini.";}});
$("reset").addEventListener("click",()=>{if(!key)return;localStorage.removeItem(key);state={answers:{}};for(const q of data.checkpoints)$(q.id).value="";render();$("status").textContent="Progres siswa aktif telah direset; data siswa lain tidak disentuh.";});
</script></body></html>
`;
  fs.writeFileSync(htmlPath, html, "utf8");
  console.log(`Built ${htmlPath} (${checkpoints.length} checkpoints)`);
}
