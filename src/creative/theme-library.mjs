export const reusableThemeLibrary = {
  "cadas-kota-numeria": {
    version: "0.1.0",
    id: "cadas-kota-numeria",
    family: "2D pixel-art adventure world",
    status: "owner_selected_candidate",
    corePromise: "Siswa menjelajahi dunia petualangan yang menjadikan konsep pelajaran sebagai alat untuk menyelesaikan misi.",
    narrativePattern: ["world reveal", "mission hook", "exploration", "concept tool", "guided demonstration", "learner checkpoint", "transfer challenge", "world reward"],
    visualLanguage: ["colorful 2D pixel-art side-scrolling environments", "layered parallax with readable playable paths", "friendly mascot and companion characters", "fantasy landmarks, bridges, gates, forests and puzzle spaces", "mostly wordless visual storytelling", "clean deterministic instructional overlays"],
    learningRules: [
      "Setiap misi harus terikat pada tujuan belajar dan tindakan bernalar siswa.",
      "Visual game menjadi pembungkus dan konteks, bukan pengganti penjelasan eksplisit.",
      "Rumus, angka, label, grafik, dan langkah penyelesaian dibuat sebagai overlay deterministik.",
      "Metafora permainan tidak boleh mengubah hubungan atau aturan akademik.",
      "Kurangi gerakan dekoratif ketika siswa perlu membaca, menghitung, atau memahami diagram.",
      "Jangan tampilkan jawaban checkpoint sebelum siswa menjawab."
    ],
    adaptationBySubject: {
      mathematics: "Gunakan misi berbasis pola, bilangan, pengukuran, model, persamaan dan pembuktian; validasi semua relasi matematis secara independen.",
      science: "Gunakan eksplorasi lingkungan dan simulasi proses; bedakan model visual dari fenomena ilmiah sebenarnya.",
      language: "Gunakan pencarian petunjuk, dialog, teks dan konteks komunikasi; jangan biarkan visual menggantikan kegiatan membaca.",
      english: "Gunakan eksplorasi kosakata, listening clues dan dialog kontekstual dengan subtitle yang terbaca.",
      socialStudies: "Gunakan peta, tempat, kronologi dan sumber; pisahkan fakta sejarah/geografi dari elemen fantasi."
    },
    reuseConstraints: [
      "Numeria adalah theme/world layer, bukan style ID baru sebelum audit delapan style selesai.",
      "Jangan mengubah atau menghapus style yang sudah terdaftar.",
      "Nama, spesies, kostum, dan detail karakter harus mengikuti referensi teaser yang diperiksa; jangan mengarang canon.",
      "Setiap bab memerlukan adaptasi akademik dan QA sendiri."
    ]
  },

  "mission-lab-investigation": {
    version: "1.0.0",
    id: "mission-lab-investigation",
    family: "mission-based discovery",
    status: "reusable_reference",
    corePromise: "Siswa menjadi penyelidik yang memecahkan masalah melalui bukti dan pengetahuan mata pelajaran.",
    narrativePattern: ["muncul masalah yang jelas", "siswa menerima peran dan tujuan", "mengumpulkan petunjuk", "mempelajari konsep sebagai alat", "menguji solusi", "menjelaskan temuan"],
    visualLanguage: ["ruang kerja/laboratorium yang ramah", "panel misi", "kartu petunjuk", "diagram yang menjelaskan konsep", "karakter pendamping yang tidak mengambil alih"],
    learningRules: [
      "Tantangan cerita harus diselesaikan dengan konsep yang sedang diajarkan.",
      "Setiap visual dekoratif harus mendukung orientasi, penalaran, atau pemahaman.",
      "Petunjuk diberikan bertahap dan menjelaskan alasan.",
      "Tidak mengubah fakta akademik agar cocok dengan cerita.",
      "Akhiri dengan refleksi tentang konsep dan penerapannya."
    ],
    adaptationBySubject: {
      mathematics: "Gunakan pola, pengukuran, model, persamaan, data atau strategi hitung sebagai bukti penyelesaian.",
      science: "Gunakan observasi, variabel, data, model dan penjelasan sebab-akibat; hindari klaim eksperimen fiktif sebagai fakta.",
      language: "Gunakan petunjuk teks, tujuan komunikasi, pilihan diksi, struktur dan bukti bacaan sebagai alat investigasi.",
      socialStudies: "Gunakan sumber, peta, kronologi, perspektif dan bukti kontekstual; pisahkan fakta dari interpretasi.",
      english: "Gunakan listening/reading clues, vocabulary in context, communicative purpose and language patterns."
    },
    reuseConstraints: [
      "Jangan menyalin nama karakter, alur, atau visual spesifik antar mata pelajaran tanpa alasan.",
      "Pertahankan pola naratif; ganti masalah, bukti, alat, dan representasi sesuai disiplin.",
      "Satu themeId dapat dipakai beberapa bab, tetapi setiap bab tetap memiliki creative brief dan approval sendiri."
    ]
  }
};
