import { buildCreativeDirection } from "./creative-direction-contract.mjs";

const requiredText = (value, name, min = 3, max = 240) => {
  if (typeof value !== "string" || value.trim().length < min || value.trim().length > max) {
    throw new Error(`creativeBrief.${name} must be ${min}–${max} characters.`);
  }
  return value.trim();
};

export function buildLessonExperience(input) {
  const chapterCode = requiredText(input.chapterCode, "chapterCode", 4, 20);
  const thematicTitle = requiredText(input.thematicTitle, "thematicTitle", 4, 64);
  const academicSubtitle = requiredText(input.academicSubtitle, "academicSubtitle", 5, 120);
  const premise = requiredText(input.premise, "premise", 20, 320);
  const studentRole = requiredText(input.studentRole, "studentRole", 3, 60);
  const world = requiredText(input.world, "world", 3, 100);
  const hookQuestion = requiredText(input.hookQuestion, "hookQuestion", 10, 180);
  const visualMotifs = input.visualMotifs;
  if (!Array.isArray(visualMotifs) || visualMotifs.length < 2 || visualMotifs.length > 8 ||
      visualMotifs.some((item) => typeof item !== "string" || item.trim().length < 2 || item.trim().length > 48)) {
    throw new Error("creativeBrief.visualMotifs must contain 2–8 short visual motifs.");
  }
  const learningObjectives = input.learningObjectives ?? [];
  if (!Array.isArray(learningObjectives) || learningObjectives.length < 1 || learningObjectives.length > 8 ||
      learningObjectives.some((item) => typeof item !== "string" || item.trim().length < 3 || item.trim().length > 200)) {
    throw new Error("learningObjectives must contain 1–8 clear objectives.");
  }
  const creativeDirection = input.creativeDirection == null
    ? null
    : buildCreativeDirection(input.creativeDirection);
  const experience = {
    schemaVersion: "1.0.0",
    chapterCode,
    reusableThemeId: input.reusableThemeId ?? null,
    ...(creativeDirection ? { creativeDirection } : {}),
    thematicTitleStatus: input.thematicTitleStatus ?? "PROPOSED",
    thematicTitle,
    academicSubtitle,
    premise,
    studentRole,
    world,
    hookQuestion,
    visualMotifs: visualMotifs.map((item) => item.trim()),
    learningObjectives: learningObjectives.map((item) => item.trim()),
    engagementArc: [
      { stage: "HOOK", purpose: "Bangkitkan rasa ingin tahu melalui masalah cerita; jangan mulai dengan definisi panjang.", studentAction: "Memprediksi dan menyampaikan dugaan." },
      { stage: "DISCOVER", purpose: "Hubungkan pengalaman konkret dengan konsep matematika.", studentAction: "Mengamati pola, objek, atau situasi." },
      { stage: "EXPLAIN", purpose: "Ajarkan konsep secara eksplisit dengan contoh bertahap dan strategi yang benar.", studentAction: "Mengikuti model konkret → visual → simbol." },
      { stage: "GUIDED_MISSION", purpose: "Berikan latihan bertingkat dengan petunjuk dan umpan balik yang menjelaskan.", studentAction: "Mencoba, menerima hint, lalu memperbaiki strategi." },
      { stage: "CHALLENGE", purpose: "Uji transfer ke situasi baru tanpa menyelipkan konsep yang belum diajarkan.", studentAction: "Memilih strategi dan menjelaskan alasan." },
      { stage: "REFLECT", purpose: "Tunjukkan bahwa matematika adalah alat yang membantu memecahkan masalah.", studentAction: "Menyebutkan strategi yang dipelajari dan kapan menggunakannya." }
    ],
    learningDesignRules: [
      "Cerita membuka rasa ingin tahu; konsep matematika tetap menjadi pusat penyelesaian.",
      "Setiap istilah dan strategi matematika dijelaskan eksplisit, bukan disamarkan sebagai permainan.",
      "Setiap contoh dan jawaban harus terhubung ke data soal yang tervalidasi.",
      "Hint menjelaskan langkah berpikir; jangan hanya memberi penalti atau menyatakan salah.",
      "Kesulitan meningkat bertahap dan memberi kesempatan mencoba ulang.",
      "Tidak menggunakan timer wajib, hukuman skor, hadiah acak berbayar, atau mekanisme mempermalukan siswa.",
      "Akhiri dengan refleksi singkat tentang kegunaan konsep matematika."
    ]
  };
  return experience;
}
