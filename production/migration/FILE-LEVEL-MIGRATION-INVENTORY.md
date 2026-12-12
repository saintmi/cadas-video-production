# File-Level Documentation Migration Inventory

**Generated:** 12 December 2026  
**Purpose:** exact file-by-file audit checklist for owner review.  
**Source copy rule:** archive blob SHA must match the source repository blob SHA. The central copy is a snapshot, not automatic content approval.

## 1. Application repository — 79 archived files

All source files below were copied to `docs/legacy-source/cadas-cara-cerdas/` with the original relative path preserved. The original `cadas-cara-cerdas/docs/` directory now contains only `README.md`. The machine template was separately restored outside the docs tree at `templates/CANONICAL_LESSON_DATA.template.json` because CI consumes it.

| Original relative path under `docs/` | Category | Blob SHA | Active disposition / review note |
|---|---|---|---|
| `aplikasi/PANDUAN_UTAMA_APLIKASI_CADAS.md` | Blueprint aplikasi | `cc1ced8327133da22f835d0a7c84c02559526611` | Distilled into 4 active technical contracts; original retained for review |
| `aplikasi/README.md` | Folder navigation / historical index | `cb008339784ec6c64c5b8ddddb12fc02bb9e2e9c` | Archive only; central active index is in production/ and docs/ |
| `assessment/AI_FREE_ESSAY_BENCHMARK.md` | Evaluator benchmark | `37e6747cfc8cd6be129fc3289c17410236587f26` | Active copy: docs/assessment/FREE-ESSAY-BENCHMARK.md; gold dataset and approval still pending |
| `assessment/GEMINI_50_KEY_BACKTEST_SETUP.md` | Legacy provider experiment | `f102a61f940cb4e870f11daec053ebf3df68f60e` | Archive only; conflicts with no-quota-evasion policy |
| `assets/brand/cadas-logo.png` | Brand asset | `d993cc18f9f789c3c8181aff72e7b6ef79a5a0ee` | Archive snapshot; canonical brand asset ownership requires separate confirmation |
| `cadas-logo.png` | Brand asset | `d993cc18f9f789c3c8181aff72e7b6ef79a5a0ee` | Archive snapshot; canonical brand asset ownership requires separate confirmation |
| `materi/KALENDER_AKADEMIK_CADAS_2026-2027_BASELINE.md` | Academic calendar | `57bef9916f7d7e5cc88d2b55dc078cb31cd233b1` | Active: production/curriculum/calendar/2026-2027-baseline.md |
| `materi/README.md` | Folder navigation / historical index | `122670460e741f1f06b39c39d6466099832a7dd0` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/AUDIT-URUTAN-MATEMATIKA-KELAS-4-9.md` | Sequence audit | `3e7d8f236e47ae3210a37c43554b3dbc0b3daed3` | Active: production/curriculum/mathematics/regular/grade-4-9-sequence-audit.md |
| `materi/reguler/matematika/CHAPTER-SESSION-PLANNING-MATEMATIKA-KELAS-4-9.md` | Session planning | `ce0f2f56682a1f89e42781b283948c7525e24f09` | Active: production/curriculum/mathematics/regular/grade-4-9-session-planning.md |
| `materi/reguler/matematika/PANDUAN_PENGEMBANGAN_MATERI_MATEMATIKA.md` | Math curriculum guide | `f97832dff6fe8e974ce9c6a949a4a379a88bc9e4` | Distilled into curriculum maps and academic/production standards |
| `materi/reguler/matematika/README.md` | Folder navigation / historical index | `28f748f16b39c36d13f2a4207c31e7de784d08df` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 4/MATERIAL-MAPPING-KELAS-4.md` | Regular math mapping | `2471f5726e2f1b288b8088ef1fc8923bed4b3c48` | Active: production/curriculum/mathematics/regular/sd/grade-4-mapping.md |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/CANONICAL_LESSON_DATA_BAB1_v0.1.0.json` | G04 Bab 1 historical package | `d71ee1b81a5a234ec325aca5bed2bcbd50a4bcd8` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/KEPUTUSAN_TEKNIS_LEARNING_PLAYER_ORIGIN_v0.1.md` | G04 Bab 1 historical package | `417a06e7746cbb5cdb885fba57c21226d67d7372` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/MASTER_MATERI_BAB1_KELAS4_SEMESTER1_v1.0.md` | G04 Bab 1 historical package | `0278aaff2f8fc25ba779c7a0ff4276f8dbc45e0f` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/MATRIKS_VALIDASI_AKADEMIK_BAB1_v0.1.md` | G04 Bab 1 historical package | `2f6660403f96cec5f8287ad91f6b820aae48fe92` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/PAKET_HANDOFF_TIM_MATERIAL_PRODUCTION_BAB1_v0.1.md` | G04 Bab 1 historical package | `0991bbd989e629727b62a8913f4fa3e61be3ebb8` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/README.md` | G04 Bab 1 historical package | `87985fde4e0032acd18ba73128427ffcd98cb4fd` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/REKONSTRUKSI_AKADEMIK_BAB1_v1.0.md` | G04 Bab 1 historical package | `726b9ea5cca57a7fff0cf511445e1228c9f1e3a8` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/SOP_PRODUKSI_QA_DAN_HANDOFF_BAB1_v1.0.md` | G04 Bab 1 historical package | `17f44eb93f5a2e18b45371a7231e43d8cf227315` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/TUJUAN_PEMBELAJARAN_DAN_BLUEPRINT_EVIDENCE_BAB1_v0.1.md` | G04 Bab 1 historical package | `d6d367082acfc1ca26c52ceff2425647c50cda14` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/archive/VIDEO_H01_LEGACY_ASSET_PENDING.md` | G04 Bab 1 historical package | `8d4bd7dcc8a5aa5e09664909fa50e7ed54b993f2` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/CADAS_H01_CORE_LEARNING_PREVIEW_v0.1.0.html` | G04 Bab 1 historical package | `30021767f66546501f12ccd620ebfcbc5088b38f` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/QA_H01_HTML5_PREVIEW_v0.1.0.md` | G04 Bab 1 historical package | `a4537369b7c684e633b94de1d55ac9a1bfcc9655` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/README.md` | G04 Bab 1 historical package | `f78cb668f2a85c046d85402318dbbefc7a756584` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/STORYBOARD_H01_PRODUKSI_ULANG_v1.0.md` | G04 Bab 1 historical package | `9347068f014d1beeb77b1804c8e62bf5d0cd8c6c` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/video/README.md` | G04 Bab 1 historical package | `b95905b14aecbd6c6e7d19818ab105fbd82c706c` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/VIDEO01_STORYBOARD_DAN_NASKAH_v1.0.md` | G04 Bab 1 historical package | `22de3615fbe3d9f1fa5fca98759becbd60877018` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/01-Core-Learning/VIDEO01_STORYBOARD_DAN_NASKAH_v1.1.md` | G04 Bab 1 historical package | `be2f4b36b7b30055f76ce546e78fb61097ec2e55` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/02-Game-Practice/README.md` | G04 Bab 1 historical package | `b6556b12ff0c61ccbd4923ab240c6dbc4f5046db` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/03-Teacher-Test/README.md` | G04 Bab 1 historical package | `38b3a24f1265062a6d7b78be8221f08ba79c05a2` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/04-Mastery/README.md` | G04 Bab 1 historical package | `caefa72d3f0adba9ace83bbe78c33f8d5429e113` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/05-Reinforcement-Bridge/README.md` | G04 Bab 1 historical package | `90b8740559823f1918af329bf98d37ddbddc2f6b` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/README.md` | G04 Bab 1 historical package | `b91a321998aa8a2e832e26b4f1ae2560628f94da` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/H01/CADAS-MATH-G04-S1-C01-H01.release.json` | G04 Bab 1 historical package | `2a987ac4062c08728aca485d6430cd7cff49225e` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/H01/README.md` | G04 Bab 1 historical package | `0a8b5e47b6badc35d80667f7097027e33f8b175c` | Archive only pending unique-content reconciliation with current G04-M01 dossier |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/README.md` | Folder navigation / historical index | `ea2257324b9f3783195afa6eeab99b29d1b782aa` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 4/Semester 2/README.md` | Folder navigation / historical index | `6cbefae9414914bd01106ae1e3d47eaddd81bf3f` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 5/MATERIAL-MAPPING-KELAS-5.md` | Regular math mapping | `23167bb5a149d09d7ecf3fc3f06ac2d48a35c032` | Active: production/curriculum/mathematics/regular/sd/grade-5-mapping.md |
| `materi/reguler/matematika/SD/Kelas 5/Semester 1/README.md` | Folder navigation / historical index | `55b7ce5c3fc71599e2a381e0f0bdf25ea3103798` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 5/Semester 2/README.md` | Folder navigation / historical index | `a8fda17c0c14830f7613a60be66547a9fe2c5058` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 6/MATERIAL-MAPPING-KELAS-6-REGULER.md` | Regular math mapping | `88d84bf11408616a292d3893bea82bd5a38a4d70` | Active: production/curriculum/mathematics/regular/sd/grade-6-mapping.md |
| `materi/reguler/matematika/SD/Kelas 6/Semester 1/README.md` | Folder navigation / historical index | `93dc11b21a4c8a5e7604633f50b86cfe95c74fbd` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SD/Kelas 6/Semester 2/README.md` | Folder navigation / historical index | `e937dbbab3ffc18e6c8ec8c65d0afc65fc417734` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 7/MATERIAL-MAPPING-KELAS-7.md` | Regular math mapping | `f9dd1c919ab13b9b4a19e544cc0c36d819097314` | Active: production/curriculum/mathematics/regular/smp/grade-7-mapping.md |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/00-KONSEP-AKADEMIK-G07-M04.md` | G07-M04 historical package | `0240d6de166f5ff2c3e1cee92cb8fd969f18a2ef` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/01-RANCANGAN-VIDEO-DAN-HTML.md` | G07-M04 historical package | `85d11c85f1566694dc9e5b0600be695186033c78` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-RANCANGAN-ENAM-SESI.md` | G07-M04 historical package | `dbed543db5cf4dc7124e9913f27d58bcc3f56818` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-Video/video-1-bentuk-aljabar/CANVA-DECK-AND-VOICE-STUDIO-HANDOFF.md` | G07-M04 historical package | `0333a4b346047b72f1851173014542011dd27e0e` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-Video/video-1-bentuk-aljabar/NASKAH-NARASI-VIDEO-1.md` | G07-M04 historical package | `9d20df38a71e3ce96a075dfa862b8e3b3d217e18` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-Video/video-1-bentuk-aljabar/PRODUCTION-MANIFEST.json` | G07-M04 historical package | `ba23a3f926f7c5e806c8b15b2faa86e1f20989df` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-Video/video-1-bentuk-aljabar/TIMECODE-SEGMENT-DAN-CHECKPOINT.md` | G07-M04 historical package | `a5b7b91dc5e2b13857b784790d4457d420949681` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/02-Video/video-1-bentuk-aljabar/VIDEO-1.srt` | G07-M04 historical package | `07de1ca61dea12de5cd9a7e51b99aa5fa4a11311` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/03-QUALITY-GATE.md` | G07-M04 historical package | `150638641b3c1a5b3d9fd924c3ed9906ea1c8405` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/04-STATUS-PRODUKSI.md` | G07-M04 historical package | `fd61d9e79a6496f0d17c093cbaa88a283466a87b` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/README.md` | G07-M04 historical package | `ea4ab7ccd5b05fbd86983344b4d4ad4f94b1332a` | Archive only pending unique-content reconciliation with current G07-M04 dossier |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/README.md` | Folder navigation / historical index | `5cd4d4ea057c28eaf173ef1a4f87b3b40fc3153d` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 2/README.md` | Folder navigation / historical index | `99e4d2197276eb1e69fe6c3fd90d970bceea56c6` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 8/MATERIAL-MAPPING-KELAS-8.md` | Regular math mapping | `07ae081e0f23b1ae99ab7f6a203bc4a9d7184172` | Active: production/curriculum/mathematics/regular/smp/grade-8-mapping.md |
| `materi/reguler/matematika/SMP/Kelas 8/Semester 1/README.md` | Folder navigation / historical index | `3ca414a843a7fc92f0f4ba36ae59269a670100ac` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 8/Semester 2/README.md` | Folder navigation / historical index | `ff16895bf5e3c4e0f60729108c639080ad57fa70` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 9/MATERIAL-MAPPING-KELAS-9-REGULER.md` | Regular math mapping | `7b485e1de0a765873d99e009de1ab30ff765e602` | Active: production/curriculum/mathematics/regular/smp/grade-9-mapping.md |
| `materi/reguler/matematika/SMP/Kelas 9/Semester 1/README.md` | Folder navigation / historical index | `ecaa75532739b51cbc4b1492c71054a70a6d0935` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/matematika/SMP/Kelas 9/Semester 2/README.md` | Folder navigation / historical index | `b130aac037b97bbaadeb3f0ada1884ee7afaa776` | Archive only; central active index is in production/ and docs/ |
| `materi/reguler/README.md` | Folder navigation / historical index | `0f19b5cb258f8779e657c02571ce8aad8822368b` | Archive only; central active index is in production/ and docs/ |
| `materi/TKA/bindo/README.md` | Folder navigation / historical index | `e28870f7de980d5abb55f5448035bd1ee5154a3c` | Archive only; central active index is in production/ and docs/ |
| `materi/TKA/bindo/SD/Kelas 6/MATERIAL-MAPPING-TKA-BAHASA-INDONESIA-KELAS-6.md` | TKA Bahasa Indonesia mapping | `bffc4b08efa9faf04f6119f13ec125ae6bbbc14d` | Active: production/curriculum/bahasa-indonesia/tka/sd/grade-6-mapping.md |
| `materi/TKA/bindo/SMP/Kelas 9/MATERIAL-MAPPING-TKA-BAHASA-INDONESIA-KELAS-9.md` | TKA Bahasa Indonesia mapping | `ba1924d997f37bdec345daaab75c10f55a2ad058` | Active: production/curriculum/bahasa-indonesia/tka/smp/grade-9-mapping.md |
| `materi/TKA/matematika/README.md` | Folder navigation / historical index | `480e0907211c25fd95e17f63a0231fa0685e8451` | Archive only; central active index is in production/ and docs/ |
| `materi/TKA/matematika/SD/Kelas 6/MATERIAL-MAPPING-TKA-MATEMATIKA-KELAS-6.md` | TKA math mapping | `6b234f9dee102fe0d1912f2d5b1e7fa43645867e` | Active: production/curriculum/mathematics/tka/sd/grade-6-mapping.md |
| `materi/TKA/matematika/SMP/Kelas 9/MATERIAL-MAPPING-TKA-MATEMATIKA-KELAS-9.md` | TKA math mapping | `a001352b359d330cabd3a11a5907b9f8e96d702a` | Active: production/curriculum/mathematics/tka/smp/grade-9-mapping.md |
| `materi/TKA/README.md` | Folder navigation / historical index | `dba2ba6b93c8682decf7c0d0cc36c2a37c1a519e` | Archive only; central active index is in production/ and docs/ |
| `produksi/CANONICAL_LESSON_DATA.template.json` | Runtime generator template | `17f4ebe72932302c919d99a2f8a426e1debfb5b2` | Moved out of docs to cadas-cara-cerdas/templates/CANONICAL_LESSON_DATA.template.json |
| `produksi/PANDUAN_PRODUKSI_MATERI_CADAS.md` | Production guide | `65944999d4e5ebdb6ff87aa329b0faed256b42fa` | Distilled into Production Workflow, Video Factory QA, and Release Governance |
| `produksi/PLAN_PREVIEW_READINESS_VERCEL_HOBBY.md` | Historical source document | `8f26f39cff766e55263dfcb81c337bb8770cb50d` | Archive only; per-file reconciliation still pending |
| `produksi/README.md` | Folder navigation / historical index | `a57e280492872762c68922f962b7fdd8b26c64a3` | Archive only; central active index is in production/ and docs/ |
| `video-production/LEARNING-VIDEO-FACTORY-SPEC.md` | Video factory spec | `740e9b314f1d95167c3cce90bbe72f842e3e1650` | Distilled into production/standards/VIDEO-FACTORY-QA.md |
| `VOICE-STUDIO-APP-TO-APP.md` | Voice Studio integration plan | `f85e4143d508ca0f3e8bafebc0a69da7c2f5bdf4` | Archive only; reconcile persistence claims against live implementation |

## 2. Voice Studio repository — 7 archived source documents

The original seven documents are preserved in `docs/integration/voice-studio/archive/source/`. Their former filenames are compatibility pointers.

| Original file | Blob SHA | Consolidated active destination |
|---|---|---|
| `ARCHITECTURE.md` | `109ae375620251095b98d0300e3b1a07dd79b869` | SERVICE-AND-INTEGRATION-CONTRACT.md |
| `AUTOMATION-API.md` | `82abbe5ae84095148d60954f97061458c509b959` | SERVICE-AND-INTEGRATION-CONTRACT.md |
| `CADAS-APP-INTEGRATION.md` | `8fe4b280996adba760c944d107d4ac8a8af42a45` | SERVICE-AND-INTEGRATION-CONTRACT.md |
| `DEPLOYMENT.md` | `a85106e45b2855e16604d14993401f1c84607266` | SERVICE-AND-INTEGRATION-CONTRACT.md |
| `GEMINI-TTS-SELECTION.md` | `a3a2eb0c62fe59be46c3fc182c7ee11dce380cfd` | GEMINI-TTS-PROVIDER-AND-VOICE-POLICY.md |
| `GEMINI-TTS.md` | `8211b04730227eaa9f02ad75833500b5aed1d82f` | GEMINI-TTS-PROVIDER-AND-VOICE-POLICY.md |
| `KEY-SECURITY.md` | `32230c99fcfac1f4cbaded50cf70318bf4dd5635` | CREDENTIAL-AND-DATA-SECURITY.md |

## 3. Owner review status

- [ ] Confirm every archive source is byte-for-byte identical to the original Git blob.
- [ ] Review each historical G04 Bab 1 item and decide whether it belongs in the current G04-M01 dossier, an output folder, or archive-only.
- [ ] Review each G07-M04 historical item against the current G07-M04 dossier and QA folder.
- [ ] Confirm the curriculum mapping copies remain the approved versions.
- [ ] Confirm the Free Essay benchmark thresholds and provide/approve the expert-gold dataset.
- [ ] Resolve the Gemini policy approval evidence and Voice Studio durable storage discrepancy.
- [ ] Confirm all old links and code paths are retired or intentionally retained.

Do not delete the archive during manual review. The owner may comment against any row; update the active destination and this inventory after each accepted decision.
