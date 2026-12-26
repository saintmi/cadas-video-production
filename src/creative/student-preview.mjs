export function buildStudentPreviewHtml(pkg) {
  if (!pkg?.scenes?.length) throw new Error("A production package with scenes is required");

  const studentData = {
    code: pkg.lesson?.code ?? "G09R-M02",
    title: pkg.lesson?.title ?? "CADAS Numeria",
    scenes: pkg.scenes.map((scene) => ({
      sceneId: scene.sceneId,
      title: scene.purpose,
      narration: scene.narration,
      overlays: scene.deterministicOverlays ?? [],
      checkpoint: scene.checkpoint ?? null
    }))
  };
  const embedded = JSON.stringify(studentData)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  const lines = [
    "<!doctype html>",
    '<html lang="id">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>" + escapeHtml(studentData.title) + " — CADAS Preview</title>",
    "<style>",
    ":root{color-scheme:light;--ink:#1e2b3a;--muted:#5d6c7c;--paper:#f5f8fb;--line:#dbe4ec;--blue:#3159d9;--teal:#168b83;--gold:#e4a33b;--white:#fff}",
    "*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.55}",
    "header{background:#fff;border-bottom:1px solid var(--line);padding:16px 22px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}",
    ".brand{font-weight:850;letter-spacing:.04em}.brand span{color:var(--teal)}.status{font-size:12px;font-weight:750;letter-spacing:.06em;color:#76531c;background:#fff4d9;border:1px solid #efd99e;border-radius:999px;padding:5px 10px}",
    "main{max-width:920px;margin:28px auto;padding:0 18px 34px}.topline{display:flex;justify-content:space-between;gap:12px;align-items:end;flex-wrap:wrap}.eyebrow{font-size:12px;color:var(--muted);font-weight:750;letter-spacing:.09em;text-transform:uppercase}h1{font-size:clamp(23px,4vw,34px);line-height:1.2;margin:5px 0 10px}.progress-wrap{min-width:170px}.progress-label{font-size:13px;color:var(--muted);display:flex;justify-content:space-between}.progress{height:8px;border-radius:99px;background:#e2eaf0;overflow:hidden;margin-top:7px}.progress>span{display:block;height:100%;background:var(--teal);width:0;transition:width .2s}",
    ".card{margin-top:18px;background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 8px 28px rgba(35,55,75,.06)}.visual{background:#e8f5f2;padding:14px;border-bottom:1px solid var(--line)}.visual svg{display:block;width:100%;height:auto;max-height:270px}.content{padding:22px}.content h2{font-size:22px;line-height:1.3;margin:0 0 10px}.narration{font-size:16px;color:#344457;max-width:72ch}.overlays{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}.overlay{border:1px solid #b8d8d3;background:#f0faf7;border-radius:11px;padding:9px 13px;font-weight:750;font-size:15px;overflow-wrap:anywhere}.checkpoint{margin-top:22px;padding:18px;border:1px solid #ead7a9;background:#fffaf0;border-radius:14px}.checkpoint h3{margin:0 0 7px;font-size:17px}.checkpoint label{display:block;font-weight:700;margin:12px 0 6px}.checkpoint input{width:100%;max-width:340px;font:inherit;padding:11px 12px;border:1px solid #9eacb9;border-radius:9px;background:#fff;color:var(--ink)}.feedback{margin-top:12px;padding:10px 12px;border-radius:9px;background:#eef7f4;color:#155e55;font-weight:700}.solution{margin-top:10px;padding:12px;background:#fff;border:1px solid #d5e2e8;border-radius:10px}.controls{display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:16px 20px;border-top:1px solid var(--line);background:#fbfcfd}.control-group{display:flex;gap:9px;flex-wrap:wrap}button{font:inherit;font-weight:750;border:1px solid #c5d0da;border-radius:10px;padding:10px 15px;background:#fff;color:var(--ink);cursor:pointer}button.primary{background:var(--blue);border-color:var(--blue);color:#fff}button:disabled{opacity:.45;cursor:not-allowed}button:focus-visible,input:focus-visible{outline:3px solid #8db7ff;outline-offset:2px}.media-note{margin-top:16px;padding:12px 14px;border:1px dashed #b7c5d0;border-radius:12px;color:var(--muted);font-size:13px;background:#fff}.footer{margin-top:14px;color:var(--muted);font-size:12px;text-align:center}",
    "@media(max-width:600px){header{padding:13px 15px}main{margin-top:18px;padding:0 12px 24px}.content{padding:17px}.controls{padding:13px}.narration{font-size:15px}}",
    "</style>",
    "</head>",
    "<body>",
    "<header><div class=\"brand\">CADAS <span>/ NUMERIA</span></div><span class=\"status\">PREVIEW · MEDIA BELUM TERPASANG</span></header>",
    "<main>",
    '<div class="topline"><div><div class="eyebrow" id="lesson-code"></div><h1 id="lesson-title"></h1></div><div class="progress-wrap"><div class="progress-label"><span>Progres belajar</span><strong id="scene-progress">1 / 7</strong></div><div class="progress" role="progressbar" aria-label="Progres belajar" aria-valuemin="1" aria-valuemax="7" aria-valuenow="1" id="progress-bar"><span id="progress-fill"></span></div></div></div>',
    '<section class="card" aria-labelledby="scene-title"><div class="visual" id="scene-visual" aria-hidden="true"></div><div class="content"><div class="eyebrow" id="scene-id"></div><h2 id="scene-title" aria-live="polite"></h2><p class="narration" id="scene-narration"></p><div class="overlays" id="scene-overlays"></div><section class="checkpoint" id="checkpoint" hidden><h3>Tantangan Numeria</h3><p id="checkpoint-question"></p><label for="checkpoint-answer">Jawabanmu</label><input id="checkpoint-answer" type="text" inputmode="numeric" autocomplete="off" placeholder="Masukkan jumlah rupiah"><div class="control-group" style="margin-top:10px"><button class="primary" id="checkpoint-submit" type="button">Kirim jawaban</button><button id="show-solution" type="button" hidden>Lihat pembahasan</button></div><div class="feedback" id="checkpoint-feedback" role="status" aria-live="polite" hidden></div><div class="solution" id="checkpoint-solution" hidden></div></section></div><div class="controls"><div class="control-group"><button id="scene-back" type="button">Sebelumnya</button><button id="scene-next" class="primary" type="button">Berikutnya</button></div><button id="reset-progress" type="button">Ulangi dari awal</button></div></section>',
    '<div class="media-note">Paket ini adalah prototipe HTML interaktif berbasis vektor. Narasi WAV, video MP4, subtitle tersinkron, thumbnail final, dan bukti browser E2E untuk paket rilis masih menunggu tahap media terpisah.</div>',
    '<p class="footer">Progres disimpan secara lokal pada perangkat ini. Tidak ada akun atau data pribadi yang dikirim.</p>',
    "</main>",
    '<script id="lesson-data" type="application/json">' + embedded + "</script>",
    "<script>",
    "(() => {",
    "const lesson = JSON.parse(document.getElementById('lesson-data').textContent);",
    "const storageKey = 'cadas-g09r-m02-numeria-preview-v1';",
    "const saved = (() => { try { return JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { return {}; } })();",
    "let index = Number.isInteger(saved.index) ? Math.max(0, Math.min(saved.index, lesson.scenes.length - 1)) : 0;",
    "let answer = typeof saved.answer === 'string' ? saved.answer : '';",
    "let submitted = saved.submitted === true;",
    "let showSolution = saved.showSolution === true;",
    "let feedbackText = typeof saved.feedbackText === 'string' ? saved.feedbackText : '';",
    "const byId = (id) => document.getElementById(id);",
    "const escapeText = (value) => String(value).replace(/[&<>\"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[char]));",
    "const citySvg = '<svg viewBox=\"0 0 760 260\" role=\"img\" aria-label=\"Kota Numeria dan jembatan\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"760\" height=\"260\" fill=\"#bfe7e7\"/><rect y=\"172\" width=\"760\" height=\"88\" fill=\"#69b9c4\"/><rect x=\"30\" y=\"74\" width=\"96\" height=\"98\" fill=\"#f3c66e\"/><rect x=\"48\" y=\"95\" width=\"18\" height=\"18\" fill=\"#fff3c4\"/><rect x=\"82\" y=\"95\" width=\"18\" height=\"18\" fill=\"#fff3c4\"/><rect x=\"160\" y=\"45\" width=\"115\" height=\"127\" fill=\"#8b9ed1\"/><rect x=\"184\" y=\"70\" width=\"20\" height=\"20\" fill=\"#e8f6ff\"/><rect x=\"225\" y=\"70\" width=\"20\" height=\"20\" fill=\"#e8f6ff\"/><rect x=\"305\" y=\"92\" width=\"105\" height=\"80\" fill=\"#d98c6d\"/><rect x=\"330\" y=\"112\" width=\"18\" height=\"18\" fill=\"#fff0d5\"/><rect x=\"365\" y=\"112\" width=\"18\" height=\"18\" fill=\"#fff0d5\"/><rect x=\"0\" y=\"164\" width=\"760\" height=\"14\" fill=\"#4b806e\"/><rect x=\"70\" y=\"145\" width=\"560\" height=\"20\" fill=\"#9b7654\"/><rect x=\"115\" y=\"165\" width=\"24\" height=\"35\" fill=\"#9b7654\"/><rect x=\"570\" y=\"165\" width=\"24\" height=\"35\" fill=\"#9b7654\"/><rect x=\"325\" y=\"130\" width=\"66\" height=\"34\" fill=\"#e6b44d\"/><rect x=\"337\" y=\"118\" width=\"42\" height=\"12\" fill=\"#c88d3b\"/><rect x=\"470\" y=\"137\" width=\"36\" height=\"27\" fill=\"#d7a15b\"/><rect x=\"476\" y=\"129\" width=\"24\" height=\"8\" fill=\"#a8733d\"/><rect y=\"218\" width=\"760\" height=\"42\" fill=\"#398f9d\"/></svg>';",
    "const cratesSvg = '<svg viewBox=\"0 0 760 260\" role=\"img\" aria-label=\"Peti bahan pekerjaan\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"760\" height=\"260\" fill=\"#e4f2ee\"/><rect y=\"206\" width=\"760\" height=\"54\" fill=\"#c3d9d2\"/><g stroke=\"#8a603c\" stroke-width=\"5\"><rect x=\"95\" y=\"125\" width=\"88\" height=\"80\" fill=\"#e5b15c\"/><path d=\"M95 125l88 80M183 125l-88 80\"/><rect x=\"205\" y=\"125\" width=\"88\" height=\"80\" fill=\"#e5b15c\"/><path d=\"M205 125l88 80M293 125l-88 80\"/><rect x=\"315\" y=\"125\" width=\"88\" height=\"80\" fill=\"#e5b15c\"/><path d=\"M315 125l88 80M403 125l-88 80\"/><rect x=\"425\" y=\"125\" width=\"88\" height=\"80\" fill=\"#e5b15c\"/><path d=\"M425 125l88 80M513 125l-88 80\"/><rect x=\"535\" y=\"125\" width=\"88\" height=\"80\" fill=\"#e5b15c\"/><path d=\"M535 125l88 80M623 125l-88 80\"/></g><rect x=\"340\" y=\"55\" width=\"80\" height=\"48\" rx=\"6\" fill=\"#fff\" stroke=\"#168b83\" stroke-width=\"4\"/><path d=\"M380 103v18\" stroke=\"#168b83\" stroke-width=\"4\"/></svg>';",
    "const blocksSvg = '<svg viewBox=\"0 0 760 260\" role=\"img\" aria-label=\"Kelompok biaya tetap dan biaya per unit\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"760\" height=\"260\" fill=\"#eaf3f8\"/><rect x=\"75\" y=\"88\" width=\"135\" height=\"92\" rx=\"8\" fill=\"#8b9ed1\"/><rect x=\"92\" y=\"105\" width=\"101\" height=\"58\" fill=\"#c8d2ed\"/><g fill=\"#e5b15c\" stroke=\"#956c3f\" stroke-width=\"4\"><rect x=\"285\" y=\"112\" width=\"74\" height=\"68\"/><rect x=\"375\" y=\"112\" width=\"74\" height=\"68\"/><rect x=\"465\" y=\"112\" width=\"74\" height=\"68\"/><rect x=\"555\" y=\"112\" width=\"74\" height=\"68\"/></g><path d=\"M235 145h35m-10-10 10 10-10 10\" stroke=\"#168b83\" stroke-width=\"5\" fill=\"none\"/></svg>';",
    "const balanceSvg = '<svg viewBox=\"0 0 760 260\" role=\"img\" aria-label=\"Gerbang keseimbangan\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"760\" height=\"260\" fill=\"#edf5f5\"/><path d=\"M380 55v142M230 94h300\" stroke=\"#527d87\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M380 54l-22 22h44z\" fill=\"#e4a33b\"/><path d=\"M230 94l-48 75h96zM530 94l-48 75h96z\" fill=\"#8b9ed1\"/><path d=\"M180 170h100M480 170h100\" stroke=\"#527d87\" stroke-width=\"8\"/><rect x=\"330\" y=\"196\" width=\"100\" height=\"18\" rx=\"6\" fill=\"#e4a33b\"/></svg>';",
    "function visualFor(sceneNumber) { if (sceneNumber === 1 || sceneNumber === 7) return citySvg; if (sceneNumber === 2) return cratesSvg; if (sceneNumber === 3 || sceneNumber === 4) return blocksSvg; return balanceSvg; }",
    "function save() { localStorage.setItem(storageKey, JSON.stringify({index, answer, submitted, showSolution, feedbackText})); }",
    "function render() {",
    "  const scene = lesson.scenes[index];",
    "  byId('lesson-code').textContent = lesson.code;",
    "  byId('lesson-title').textContent = lesson.title;",
    "  byId('scene-id').textContent = scene.sceneId;",
    "  byId('scene-title').textContent = scene.title;",
    "  byId('scene-narration').textContent = scene.narration;",
    "  byId('scene-visual').innerHTML = visualFor(index + 1);",
    "  byId('scene-overlays').innerHTML = scene.overlays.map((item) => '<p class=\"overlay\">' + escapeText(item) + '</p>').join('');",
    "  byId('scene-progress').textContent = (index + 1) + ' / ' + lesson.scenes.length;",
    "  byId('progress-fill').style.width = (((index + 1) / lesson.scenes.length) * 100) + '%';",
    "  byId('progress-bar').setAttribute('aria-valuenow', String(index + 1));",
    "  byId('scene-back').disabled = index === 0;",
    "  byId('scene-next').disabled = index === lesson.scenes.length - 1;",
    "  const checkpoint = Boolean(scene.checkpoint);",
    "  byId('checkpoint').hidden = !checkpoint;",
    "  if (checkpoint) {",
    "    byId('checkpoint-question').textContent = scene.checkpoint.question;",
    "    byId('checkpoint-answer').value = answer;",
    "    byId('checkpoint-feedback').hidden = !submitted;",
    "    byId('checkpoint-feedback').textContent = feedbackText;",
    "    byId('show-solution').hidden = !submitted;",
    "    byId('checkpoint-solution').hidden = !(submitted && showSolution);",
    "    byId('checkpoint-solution').textContent = showSolution ? 'Model biaya: 20.000 + (5.000 × 6) = 50.000. Jadi total biaya untuk enam unit pekerjaan adalah Rp50.000.' : '';",
    "  }",
    "}",
    "byId('scene-back').addEventListener('click', () => { index = Math.max(0, index - 1); save(); render(); });",
    "byId('scene-next').addEventListener('click', () => { index = Math.min(lesson.scenes.length - 1, index + 1); save(); render(); });",
    "byId('checkpoint-answer').addEventListener('input', (event) => { answer = event.target.value; save(); });",
    "byId('checkpoint-submit').addEventListener('click', () => {",
    "  const normalized = answer.replace(/[^0-9]/g, '');",
    "  const correct = Number(normalized) === (20000 + 5000 * 6);",
    "  submitted = true;",
    "  showSolution = false;",
    "  feedbackText = correct ? 'Tepat! Model biaya yang kamu gunakan sudah benar.' : 'Belum tepat. Pisahkan biaya tetap, lalu tambahkan biaya per unit untuk enam pekerjaan.';",
    "  save(); render();",
    "});",
    "byId('show-solution').addEventListener('click', () => { showSolution = true; save(); render(); });",
    "byId('reset-progress').addEventListener('click', () => { localStorage.removeItem(storageKey); index = 0; answer = ''; submitted = false; showSolution = false; feedbackText = ''; render(); });",
    "document.addEventListener('keydown', (event) => { if (event.key === 'ArrowRight' && index < lesson.scenes.length - 1) { index += 1; save(); render(); } if (event.key === 'ArrowLeft' && index > 0) { index -= 1; save(); render(); } });",
    "render();",
    "})();",
    "</script>",
    "</body>",
    "</html>"
  ];

  return lines.join("\n") + "\n";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>\"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}
