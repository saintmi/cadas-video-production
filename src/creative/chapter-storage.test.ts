import { describe, expect, it } from "vitest";
import path from "node:path";
import { resolveChapterOutputPath } from "./chapter-storage.mjs";

describe("chapter-scoped artifact storage", () => {
  const root = "/repo";
  const chapter = { code: "G07-M04", directory: "mathematics/smp/g07-m04" };

  it("routes generated artifacts into the registered chapter dossier", () => {
    expect(resolveChapterOutputPath(root, chapter, "video-01")).toBe(
      path.join(root, "production", "chapters", "mathematics/smp/g07-m04", "outputs", "video-01")
    );
  });

  it("rejects unregistered or path-traversal chapter destinations", () => {
    expect(() => resolveChapterOutputPath(root, null)).toThrow();
    expect(() => resolveChapterOutputPath(root, { ...chapter, directory: "../outside" })).toThrow();
    expect(() => resolveChapterOutputPath(root, chapter, "../../outside")).toThrow();
  });
});
