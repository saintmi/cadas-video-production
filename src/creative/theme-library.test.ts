import { describe, expect, it } from "vitest";
import { reusableThemeLibrary } from "./theme-library.mjs";

describe("reusable creative theme library", () => {
  it("registers Kota Numeria as a candidate world/theme layer, not a ninth style", () => {
    const numeria = reusableThemeLibrary["cadas-kota-numeria"];

    expect(numeria.id).toBe("cadas-kota-numeria");
    expect(numeria.status).toBe("owner_selected_candidate");
    expect(numeria).not.toHaveProperty("styleId");
    expect(numeria.visualLanguage).toContain(
      "colorful 2D pixel-art side-scrolling environments"
    );
    expect(numeria.reuseConstraints).toContain(
      "Numeria adalah theme/world layer, bukan style ID baru sebelum audit delapan style selesai."
    );
    expect(numeria.reuseConstraints).toContain(
      "Jangan mengubah atau menghapus style yang sudah terdaftar."
    );
  });

  it("keeps the existing mission-lab-investigation theme intact", () => {
    const missionLab = reusableThemeLibrary["mission-lab-investigation"];

    expect(missionLab.id).toBe("mission-lab-investigation");
    expect(missionLab.status).toBe("reusable_reference");
    expect(missionLab.learningRules).toContain(
      "Tidak mengubah fakta akademik agar cocok dengan cerita."
    );
  });
});
