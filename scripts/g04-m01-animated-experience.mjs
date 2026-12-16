export function renderG04M01AnimatedExperience() {
  return `
<style>
.numeria{position:relative;overflow:hidden;margin:22px 0;padding:clamp(18px,3vw,30px);border-radius:24px;color:#f4f8ff;background:radial-gradient(circle at 85% 5%,#355f91 0,transparent 34%),linear-gradient(135deg,#101e37,#172d4b 62%,#24466a);box-shadow:0 18px 48px #10243b2b}
.numeria:before,.numeria:after{content:"";position:absolute;border:1px solid #9fc7ee30;border-radius:50%;width:280px;height:280px;right:-120px;bottom:-180px;pointer-events:none}
.numeria:after{width:190px;height:190px;right:-70px;bottom:-135px}
.numeria-top{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.numeria-kicker{font-size:11px;font-weight:900;letter-spacing:.18em;color:#9fd5ff}
.numeria h2{color:#fff;font-size:clamp(22px,4vw,32px);margin:8px 0}.numeria-intro{color:#d7e8fa;max-width:680px;line-height:1.6}
.numeria-guide{display:flex;gap:12px;align-items:center;margin:18px 0;padding:12px 15px;background:#ffffff12;border:1px solid #ffffff20;border-radius:16px}
.numeria-avatar{display:grid;place-items:center;flex:0 0 48px;height:48px;border-radius:15px;background:linear-gradient(145deg,#ffd36e,#ff9e56);font-size:26px;box-shadow:0 6px 18px #07172b55;animation:numeria-float 3s ease-in-out infinite}
.numeria-guide p{margin:0;color:#e9f3ff;line-height:1.5}.numeria-guide strong{color:#fff}
.numeria-console{background:#f5f8fc;color:#172b45;border-radius:18px;padding:16px;margin-top:18px;box-shadow:0 12px 28px #07172b40}
.numeria-examples{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.numeria button{font:inherit;cursor:pointer;border:0;border-radius:10px;padding:10px 13px;font-weight:800}
.numeria-example{background:#e5edf6;color:#25425f}.numeria-example[aria-pressed=true]{background:#175b91;color:white;box-shadow:0 4px 12px #175b9140}
.numeria-number{font-size:clamp(34px,7vw,54px);font-weight:950;letter-spacing:.05em;color:#153d63;text-align:center;margin:4px 0 14px;font-variant-numeric:tabular-nums}
.numeria-racks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.numeria-racks[data-position-count="5"]{grid-template-columns:repeat(5,minmax(0,1fr))}
.numeria-rack{position:relative;min-height:126px;padding:12px 8px 10px;text-align:center;border-radius:13px;background:linear-gradient(180deg,#fff,#eaf1f8);border:1px solid #d8e2ed;overflow:hidden}
.numeria-rack-label{font-size:11px;color:#526b83;font-weight:800}.numeria-digit{display:grid;place-items:center;margin:10px auto 7px;width:52px;height:52px;border-radius:14px;background:linear-gradient(145deg,#4e9fe0,#24649e);color:#fff;font-size:28px;font-weight:950;box-shadow:0 7px 15px #174b7735;animation:numeria-pop .38s cubic-bezier(.2,.8,.2,1) both}
.numeria-rack:nth-child(2) .numeria-digit{background:linear-gradient(145deg,#42bda5,#218875)}.numeria-rack:nth-child(3) .numeria-digit{background:linear-gradient(145deg,#f3b34e,#d88922)}.numeria-rack:nth-child(4) .numeria-digit{background:linear-gradient(145deg,#a58be9,#7355bd)}
.numeria-value{font-size:12px;color:#314f6d;font-weight:850;min-height:18px}
.numeria-decomp{margin:14px 0 0;padding:12px;border-radius:12px;background:#e6eff8;color:#214361;text-align:center;font-weight:850;line-height:1.6}
.numeria-compare{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:14px;padding:13px;border-radius:12px;background:#eaf5f4;color:#164b49}
.numeria-compare button{background:#176e68;color:#fff}.numeria-compare-result{font-weight:750;line-height:1.5}
.numeria-note{font-size:12px;color:#c2d7eb;margin:14px 0 0;line-height:1.5}
@keyframes numeria-pop{from{opacity:.25;transform:translateY(15px) scale(.82)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes numeria-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@media(max-width:520px){.numeria-racks{gap:4px}.numeria-rack{min-height:104px;padding:8px 2px}.numeria-rack-label{font-size:8px;letter-spacing:-.02em}.numeria-digit{width:36px;height:36px;font-size:20px}.numeria-value{font-size:9px}.numeria-console{padding:10px}}
@media(prefers-reduced-motion:reduce){.numeria-avatar,.numeria-digit{animation:none!important;transition:none!important}}
</style>
<section class="numeria" aria-labelledby="numeria-title" data-numeria-scene="G04-M01">
  <div class="numeria-top"><span class="numeria-kicker">NUMERIA ARCHIVE · INTERACTIVE MISSION</span><span aria-hidden="true">✦ ✦ ✦</span></div>
  <h2 id="numeria-title">Aktifkan Scanner Nilai Tempat!</h2>
  <p class="numeria-intro">Satu digit bisa berubah nilainya karena posisinya. Bantu Nara memeriksa kode arsip agar tidak salah masuk rak.</p>
  <div class="numeria-guide"><div class="numeria-avatar" aria-hidden="true">🧭</div><p><strong>Nara, penjaga arsip:</strong> “Pilih satu kode. Perhatikan empat posisi untuk bilangan sampai 9.999, dan posisi puluh ribuan saat kita membuka kode 10.000!”</p></div>
  <div class="numeria-console">
    <div class="numeria-examples" role="group" aria-label="Pilih contoh bilangan">
      <button class="numeria-example" type="button" data-number="3286" aria-pressed="true">Kode 3.286</button>
      <button class="numeria-example" type="button" data-number="7003" aria-pressed="false">Kode 7.003</button>
      <button class="numeria-example" type="button" data-number="2150" aria-pressed="false">Kode 2.150</button>
      <button class="numeria-example" type="button" data-number="10000" aria-pressed="false">Batas 10.000</button>
    </div>
    <div class="numeria-number" id="numeria-number" aria-live="polite">3.286</div>
    <div class="numeria-racks" id="numeria-racks" data-position-count="4">
      <div class="numeria-rack" data-place-position="ten-thousands" hidden><div class="numeria-rack-label">PULUH RIBUAN</div><div class="numeria-digit" data-digit="0">0</div><div class="numeria-value" data-value="0">0</div></div>
      <div class="numeria-rack"><div class="numeria-rack-label">RIBUAN</div><div class="numeria-digit" data-digit="1">3</div><div class="numeria-value" data-value="1">3.000</div></div>
      <div class="numeria-rack"><div class="numeria-rack-label">RATUSAN</div><div class="numeria-digit" data-digit="2">2</div><div class="numeria-value" data-value="2">200</div></div>
      <div class="numeria-rack"><div class="numeria-rack-label">PULUHAN</div><div class="numeria-digit" data-digit="3">8</div><div class="numeria-value" data-value="3">80</div></div>
      <div class="numeria-rack"><div class="numeria-rack-label">SATUAN</div><div class="numeria-digit" data-digit="4">6</div><div class="numeria-value" data-value="4">6</div></div>
    </div>
    <p class="numeria-decomp" id="numeria-decomp" aria-live="polite">3.286 = 3.000 + 200 + 80 + 6</p>
    <div class="numeria-compare"><div><strong>Gerbang perbandingan</strong><div class="numeria-compare-result" id="numeria-compare-result" aria-live="polite">Pilih kode yang lebih besar: 5.308 atau 5.380?</div></div><div class="numeria-examples" role="group" aria-label="Pilih kode yang lebih besar"><button class="numeria-example" type="button" data-compare-choice="5308">5.308</button><button class="numeria-example" type="button" data-compare-choice="5380">5.380</button></div></div>
  </div>
  <p class="numeria-note">Perhatikan: pada 7.003, dua digit nol tetap menjaga posisi ratusan dan puluhan. Pada 10.000, digit 1 menempati posisi puluh ribuan dan empat nol menjaga empat posisi berikutnya. Nol tidak menambah nilai, tetapi tidak boleh dihilangkan.</p>
</section>
<script>
(() => {
  const root = document.querySelector('[data-numeria-scene="G04-M01"]');
  if (!root || root.dataset.ready === "true") return;
  root.dataset.ready = "true";
  const examples = {
    "3286": {label:"3.286", digits:["3","2","8","6"], values:["3.000","200","80","6"], sum:"3.000 + 200 + 80 + 6"},
    "7003": {label:"7.003", digits:["7","0","0","3"], values:["7.000","0","0","3"], sum:"7.000 + 0 + 0 + 3"},
    "2150": {label:"2.150", digits:["2","1","5","0"], values:["2.000","100","50","0"], sum:"2.000 + 100 + 50 + 0"},
    "10000": {label:"10.000", digits:["1","0","0","0","0"], values:["10.000","0","0","0","0"], sum:"1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1"}
  };
  const number = root.querySelector("#numeria-number");
  const decomposition = root.querySelector("#numeria-decomp");
  const racks = root.querySelector("#numeria-racks");
  const tenThousandsRack = root.querySelector('[data-place-position="ten-thousands"]');
  root.querySelectorAll(".numeria-example").forEach((button) => button.addEventListener("click", () => {
    const item = examples[button.dataset.number];
    if (!item) return;
    root.querySelectorAll(".numeria-example").forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
    const hasTenThousandsPosition = item.digits.length === 5;
    tenThousandsRack.hidden = !hasTenThousandsPosition;
    racks.dataset.positionCount = hasTenThousandsPosition ? "5" : "4";
    number.textContent = item.label;
    const positionOffset = hasTenThousandsPosition ? 0 : 1;
    item.digits.forEach((digit, index) => {
      const positionIndex = index + positionOffset;
      const digitNode = root.querySelector('[data-digit="' + positionIndex + '"]');
      const valueNode = root.querySelector('[data-value="' + positionIndex + '"]');
      digitNode.textContent = digit;
      digitNode.style.animation = "none";
      void digitNode.offsetWidth;
      digitNode.style.animation = "";
      valueNode.textContent = item.values[index];
    });
    decomposition.textContent = item.label + " = " + item.sum;
  }));
  root.querySelectorAll("[data-compare-choice]").forEach((button) => button.addEventListener("click", () => {
    const result = root.querySelector("#numeria-compare-result");
    result.textContent = button.dataset.compareChoice === "5380"
      ? "Tepat! 5.380 lebih besar. Ribuan dan ratusan sama; pada puluhan, 8 lebih besar daripada 0."
      : "Belum tepat. Bandingkan dari kiri: ribuan sama, ratusan sama, lalu lihat puluhan. Coba lagi!";
  }));
})();
</script>`;
}
