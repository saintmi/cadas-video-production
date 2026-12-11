import path from "node:path";

export function resolveChapterOutputPath(repositoryRoot, chapter, artifactId = "youtube-package") {
  if (!chapter || typeof chapter.code !== "string" || typeof chapter.directory !== "string") {
    throw new Error("A registered chapter with code and directory is required for chapter-scoped output.");
  }
  if (!/^[A-Z0-9-]{4,24}$/.test(chapter.code)) throw new Error("Invalid chapter code.");
  if (!/^[a-z0-9/-]+$/.test(chapter.directory) || chapter.directory.startsWith("/") || chapter.directory.split("/").includes("..")) {
    throw new Error("Invalid registered chapter directory.");
  }
  if (!/^[a-z0-9-]{1,48}$/.test(artifactId)) throw new Error("Invalid artifact id.");
  return path.join(repositoryRoot, "production", "chapters", chapter.directory, "outputs", artifactId);
}
