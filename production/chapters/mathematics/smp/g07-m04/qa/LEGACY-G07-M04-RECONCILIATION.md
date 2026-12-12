# G07-M04 — Reconciliation of Legacy Aljabar Production Documents

**Audit date:** 12 December 2026  
**Decision:** Historical drafts are retained inside this chapter's archive; the three current dossier documents remain the only maintained academic/design sources.  
**Source inventory:** [File-Level Migration Inventory](../../../../../migration/FILE-LEVEL-MIGRATION-INVENTORY.md).

## 1. Current dossier is the authority

The active G07-M04 dossier has exactly three maintained source documents:
- [references.md](../references.md) — scope, sources, prerequisites, decisions, and source synchronization.
- [raw-materials.md](../raw-materials.md) — concepts, methods, examples, questions/keys, misconceptions, feedback, video narration, HTML interactions, assessment, and Cara Cepat analysis.
- [thematic-concept.md](../thematic-concept.md) — proposed theme, two-video plan, six HTML sessions, learning arc, and design/approval gates.

The current allocation remains two cycles: six online sessions (H01–H06) and two teacher clinics. The old six-session planning table is consistent at this high level, but the current raw/theme documents provide the maintained detailed contract.

## 2. Legacy source-by-source disposition

| Legacy source | Finding | Disposition |
|---|---|---|
| `00-KONSEP-AKADEMIK-G07-M04.md` | Initial academic concept; status explicitly draft, not approved | Historical reference only; current raw materials supersedes it |
| `01-RANCANGAN-VIDEO-DAN-HTML.md` | Two-video/six-HTML proposal; same broad structure now exists in current thematic concept | Historical reference only; do not maintain in parallel |
| `02-RANCANGAN-ENAM-SESI.md` | Six online sessions + two manual clinics; allocation matches current references | Historical source; current raw/theme and chapter map are canonical |
| `CANVA-DECK-AND-VOICE-STUDIO-HANDOFF.md` | Draft handoff, not proof of final audio or page export | Keep in chapter archive; use current service contract and Video Factory QA |
| `NASKAH-NARASI-VIDEO-1.md` | Historical narration draft; no final audio checksum or final approval is attached | Keep in chapter archive; compare against current raw-materials before reuse |
| `TIMECODE-SEGMENT-DAN-CHECKPOINT.md` | Historical timing/checkpoint plan | Keep in chapter archive; recalculate against final measured audio and current HTML session IDs |
| `PRODUCTION-MANIFEST.json` and `VIDEO-1.srt` | Historical machine manifest and subtitles; cannot prove final MP4/audio identity | Keep in chapter archive; never treat as approved final assets |
| `03-QUALITY-GATE.md` | Legacy chapter checklist duplicates current global Video Factory QA | Archive only; use the consolidated QA standard |
| `04-STATUS-PRODUKSI.md` | Dated status snapshot from initial draft | Historical only; current state comes from dossier metadata, outputs, QA and latest CI |

All original files are preserved under [archive/legacy-source](../archive/legacy-source/README.md), with their original Git blob identities.

## 3. Current production and QA state

- The current [Video 1 output folder](../outputs/video-01/README.md) is planned; final render, immutable page exports, audio, subtitles, FFprobe/decode report, checksums, and approval evidence are not recorded as complete.
- The current [Video 2 output folder](../outputs/video-02/README.md) is also planned; do not infer production completion from the folder existing.
- The current Canva preflight [G07-M04 Video 1 Audit](G07-M04-VIDEO-1-CANVA-AUDIT.md) is **REVIEW — not approved for full render**. It records P2 text/spacing defects and P1 verification needs for x/X consistency and checkpoint answer leakage. It explicitly did not inspect immutable page exports, page-specific OCR, full-resolution visuals, or final MP4.
- The current production changelog records only the initial dossier and contract-level checks; it does not certify final media.

## 4. Required work before production approval

1. Finish academic review of raw materials, all examples/keys, accepted alternative methods, and Cara Cepat candidates.
2. Correct the Canva text defects and verify x/X consistency and checkpoint answer visibility at page/animation/narration level.
3. Capture immutable page exports and page-specific OCR/visual review evidence.
4. Reconcile the narration script and timecodes to the approved raw materials and current session IDs.
5. Generate final audio/video, inspect the actual rendered MP4, and attach checksums/FFprobe/decode reports.
6. Run the integrated HTML/player browser tests and confirm video checkpoint → HTML response → feedback/resume.
7. Record academic and production approval against exact source and output hashes.

**Conclusion:** The old G07-M04 source files are preserved within the chapter folder but are not parallel active specifications. Current academic authority is the three-document dossier; current release status remains not approved until the listed gates are evidenced.
