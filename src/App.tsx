import { useEffect, useMemo, useState } from "react";
import { Activity, AudioLines, CheckCircle2, Clapperboard, FileCheck2, Film, Palette, ShieldCheck, AlertCircle, ScanEye } from "lucide-react";
import { validateManifest } from "./domain/validator";
import LiveE2EPanel from "./LiveE2EPanel";
import { auditRenderedMedia, type PostRenderAuditInput } from "./domain/post-render-audit";

const sampleManifest = {
  schemaVersion: "1.0.0", projectId: "G07-M04", videoId: "VIDEO-01", title: "Bentuk Aljabar",
  learnerLevel: "SMP Kelas 7 Semester 1", aspectRatio: "16:9", width: 1920, height: 1080,
  sourceRevision: "source-v1", scriptRevision: "script-v1", targetDurationMs: 135000,
  assets: [{ id: "audio-01", kind: "audio", uri: "blob://audio-01" }],
  academicChecks: [{ id: "claim-01", claim: "Variabel menyatakan nilai yang belum diketahui.", sourceReference: "pilot-source#concept-1", category: "definition", decision: "verified", verificationMethod: "human", evidence: "Contoh fixture UI, bukan approval produksi.", reviewerId: "demo-reviewer" }],
  scenes: [{ id: "scene-01", title: "Pembukaan dan tujuan belajar", learningObjective: "Memahami variabel, koefisien, dan konstanta",
    startMs: 0, endMs: 135000, narrationText: "Pada video ini kita akan mengenali bentuk aljabar, memahami variabel, koefisien, dan konstanta, kemudian berlatih menyederhanakan suku sejenis.",
    expectedWordsPerMinute: 125, pauseMs: 0, requiredVisualTerms: [], academicCheckIds: ["claim-01"], canvaPage: 1, audioAssetId: "audio-01" }]
};

const samplePostRender: PostRenderAuditInput = {
  expectedWidth: 1920, expectedHeight: 1080, expectedDurationMs: 135000,
  probe: { format: { duration: "135.0" }, streams: [
    { codec_type: "video", codec_name: "h264", width: 1920, height: 1080 },
    { codec_type: "audio", codec_name: "aac", sample_rate: "48000", channels: 2 }
  ] },
  fullDecodeSucceeded: true, blackFrameCount: 0, frozenFrameCount: 0, audioPeakDbfs: -1.2, audioSilenceRatio: 0.02
};

type Page = "overview" | "backtest" | "postrender" | "live";
export default function App() {
  const [page, setPage] = useState<Page>("overview");
  const [raw, setRaw] = useState(() => {
    try { return localStorage.getItem("cadas-video-manifest-draft") ?? JSON.stringify(sampleManifest, null, 2); }
    catch { return JSON.stringify(sampleManifest, null, 2); }
  });
  const [postRaw, setPostRaw] = useState(JSON.stringify(samplePostRender, null, 2));
  useEffect(() => { try { localStorage.setItem("cadas-video-manifest-draft", raw); } catch { /* storage may be unavailable */ } }, [raw]);
  const report = useMemo(() => { try { return validateManifest(JSON.parse(raw)); } catch { return validateManifest(null); } }, [raw]);
  const postReport = useMemo(() => {
    try { return auditRenderedMedia(JSON.parse(postRaw) as PostRenderAuditInput); }
    catch { return auditRenderedMedia({ ...samplePostRender, fullDecodeSucceeded: false }); }
  }, [postRaw]);

  return <div className="shell">
    <aside>
      <div className="brand"><span><Clapperboard/></span><b>CADAS VIDEO<small>PRODUCTION STUDIO</small></b></div>
      <label>WORKSPACE</label>
      <button className={page === "overview" ? "active" : ""} onClick={() => setPage("overview")}><Activity/> Overview</button>
      <button className={page === "backtest" ? "active" : ""} onClick={() => setPage("backtest")}><ShieldCheck/> Pre-render Backtest</button>
      <button className={page === "postrender" ? "active" : ""} onClick={() => setPage("postrender")}><ScanEye/> Post-render Audit</button>
      <button className={page === "live" ? "active" : ""} onClick={() => setPage("live")}><Clapperboard/> Live Render E2E</button>
      <hr/><label>CONNECTED SERVICES</label>
      <p><Palette/> Canva <em>Adapter contract tested</em></p>
      <p><AudioLines/> CADAS Audio <em>WAV inspector tested</em></p>
      <footer>P0–P4 FOUNDATION · DEVELOPMENT</footer>
    </aside>
    <main>
      <header><div><small>LEARNING VIDEO PRODUCTION</small><h1>{page === "overview" ? "Production overview" : page === "backtest" ? "Pre-render backtest" : page === "live" ? "Live render E2E" : "Post-render audit"}</h1></div><span>DEVELOPMENT</span></header>
      {page === "overview" ? <>
        <section className="intro"><div><h2>Quality before volume.</h2><p>Setiap video harus lolos pemeriksaan isi, visual, narasi, dan timing sebelum full render.</p></div><button className="gold" onClick={() => setPage("backtest")}><FileCheck2/> Jalankan backtest</button></section>
        <section className="metrics">
          <article><Activity/><small>Active projects</small><strong>1</strong><p>Pilot G07-M04</p></article>
          <article><Palette/><small>Canva ingestion</small><strong>9 pages</strong><p>Metadata tersedia; export belum terverifikasi</p></article>
          <article><AudioLines/><small>Narration</small><strong>Charon</strong><p>WAV inspector tersedia; E2E belum dilakukan</p></article>
          <article><CheckCircle2/><small>Release-ready</small><strong>0</strong><p>Belum ada MP4 terverifikasi</p></article>
        </section>
        <section className="panel"><small>PILOT PROJECT</small><h3>G07-M04 · Bentuk Aljabar dan Persamaan Linear</h3>
          <div className="video"><Film/><div><b>Video 1 — Bentuk Aljabar</b><p>Canva design DAHdPUEymow · 9 pages · 1920×1080</p></div></div>
          <div className="video"><Film/><div><b>Video 2 — Persamaan Linear</b><p>Script, design, and scene mapping pending verification</p></div></div>
        </section>
        <section className="panel"><small>QUALITY GATES</small><h3>Production lifecycle</h3><div className="steps">{["Academic","Script & timing","Canva visual","Audio","Pre-render","Preview","Full render","Post-render","Approval"].map((x,i)=><span key={x}><i>{i+1}</i>{x}</span>)}</div></section>
      </> : page === "backtest" ? <section className="panel">
        <div className="heading"><div><small>DETERMINISTIC PRE-RENDER ENGINE</small><h3>Source manifest validation</h3><p>Validasi struktur, timing narasi, Canva evidence, audio duration/transcript, dan checkpoint policy.</p></div><b className={report.status === "PASS" ? "pass" : "fail"}>{report.status}</b></div>
        <label htmlFor="manifest">Production manifest JSON</label><textarea id="manifest" value={raw} onChange={event => setRaw(event.target.value)} spellCheck={false}/>
        <div className="heading"><b>Validation findings</b><small>{report.findings.length} finding(s) · P0 {report.summary.p0} / P1 {report.summary.p1} / P2 {report.summary.p2}</small></div>
        {report.findings.length === 0 ? <div className="success"><CheckCircle2/> Manifest checks passed. Ini belum merupakan persetujuan akademik atau izin full render.</div> : report.findings.map((finding,index)=><div className="finding" key={finding.code+index}><AlertCircle/><div><b>{finding.code} · {finding.severity}</b><p>{finding.message}</p>{finding.sceneId&&<small>Scene: {finding.sceneId}</small>}</div></div>)}
        <div className="notice"><ShieldCheck/> Pemeriksaan isi visual memerlukan export/OCR per halaman. Lolos manifest tidak membuktikan kebenaran rumus, diagram, atau kecocokan semantik Canva.</div>
      </section> : <section className="panel">
        <div className="heading"><div><small>ACTUAL ARTIFACT AUDIT RULES</small><h3>MP4 audit evidence</h3><p>Uji metadata FFprobe, decode penuh, frame sampling, dan metrik audio.</p></div><b className={postReport.status === "PASS" ? "pass" : "fail"}>{postReport.status}</b></div>
        <label htmlFor="postrender">Post-render audit input JSON</label><textarea id="postrender" value={postRaw} onChange={event => setPostRaw(event.target.value)} spellCheck={false}/>
        <div className="heading"><b>Audit findings</b><small>{postReport.findings.length} finding(s) · P0 {postReport.summary.p0} / P1 {postReport.summary.p1} / P2 {postReport.summary.p2}</small></div>
        {postReport.findings.length === 0 ? <div className="success"><CheckCircle2/> Probe fixture passed. Ini belum membuktikan MP4 nyata telah diperiksa.</div> : postReport.findings.map((finding,index)=><div className="finding" key={finding.code+index}><AlertCircle/><div><b>{finding.code} · {finding.severity}</b><p>{finding.message}</p></div></div>)}
        <div className="notice"><ScanEye/> Worker sudah dapat memeriksa MP4 aktual melalui FFprobe/FFmpeg dan menghitung SHA-256. Halaman UI ini masih memakai fixture JSON dan belum terhubung ke API/worker; status PASS di sini bukan hasil audit berkas nyata.</div>
      </section> : page === "live" ? <LiveE2EPanel/>}
      <footer>CADAS VIDEO · PRODUCTION SOURCE OF TRUTH · 2026</footer>
    </main>
  </div>;
}
