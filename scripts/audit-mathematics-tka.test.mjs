import { describe, expect, it } from "vitest";
import { parseTkaPlan, reconcileTka } from "./audit-mathematics-tka.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const makePlan = () => {
  const rows = [];
  rows.push("## 5. Chapter Session Planning — TKA Matematika Kelas 6 SD");
  rows.push("| Kode | Fokus | Siklus | Total sesi | Fokus O1 |");
  rows.push("|---|---|---:|---:|---|");
  for (let i = 1; i <= 6; i++) rows.push(`| T6M-${String(i).padStart(2, "0")} | Domain ${i} | ${i === 1 || i === 2 || i === 5 ? 2 : 1} | ${(i === 1 || i === 2 || i === 5 ? 2 : 1) * 4} | Explain |`);
  rows.push("## 9. Chapter Session Planning — TKA Matematika Kelas 9 SMP");
  rows.push("| Kode | Fokus | Siklus | Total sesi | Fokus O1 |");
  rows.push("|---|---|---:|---:|---|");
  const cycles = [2,1,1,1,1,2,1,2,1,1];
  cycles.forEach((cycle, i) => rows.push(`| T9M-${String(i + 1).padStart(2, "0")} | Domain ${i + 1} | ${cycle} | ${cycle * 4} | Explain |`));
  return rows.join("\n");
};

describe("TKA mathematics curriculum audit", () => {
  it("parses all 16 canonical TKA domains and their session totals", () => {
    const plan = parseTkaPlan(makePlan());
    expect(plan.totals).toEqual({ domains: 16, cycles: 22, sessions: 88, online: 66, manual: 22 });
  });

  it("rejects an invalid cycle-to-session allocation", () => {
    const markdown = makePlan().replace("| T6M-01 | Domain 1 | 2 | 8 | Explain |", "| T6M-01 | Domain 1 | 2 | 7 | Explain |");
    expect(() => parseTkaPlan(markdown)).toThrow(/Invalid canonical TKA allocation/);
  });

  it("reconciles dossier metadata and required files without claiming academic approval", () => {
    const plan = parseTkaPlan(makePlan());
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-tka-audit-"));
    try {
      for (const domain of plan.domains) {
        const dir = path.join(root, domain.root, domain.code.toLowerCase());
        fs.mkdirSync(dir, { recursive: true });
        const manifest = {
          chapterCode: domain.code,
          canonicalTitle: domain.title,
          productionStatus: "SOURCE_MAPPED_DOSSIER_CREATED",
          designDecisions: { sessionCycleCount: domain.cycles, onlineSessionCount: `ALLOCATED_${domain.online}`, manualSessionCount: `ALLOCATED_${domain.manual}` },
          sessionArchitecture: { cycles: domain.cycles, onlineSessions: domain.online, manualSessions: domain.manual, totalSessions: domain.sessions },
        };
        fs.writeFileSync(path.join(dir, "chapter.json"), JSON.stringify(manifest));
        for (const file of ["references.md", "raw-materials.md", "thematic-concept.md", "README.md"]) fs.writeFileSync(path.join(dir, file), "fixture");
      }
      const report = reconcileTka(plan, root);
      expect(report.status).toBe("RECONCILED");
      expect(report.plan).toEqual({ domains: 16, cycles: 22, sessions: 88, online: 66, manual: 22 });
      expect(report.note).toContain("tidak membuktikan isi akademik");
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
