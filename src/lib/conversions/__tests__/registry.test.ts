import { describe, it, expect } from "vitest";
import { getAllPairs, getPair, getCategory } from "../registry";
import { conversionRegistry } from "../registry";

describe("conversionRegistry", () => {
  describe("registry integrity", () => {
    it("has all categories", () => {
      expect(conversionRegistry.length).toBeGreaterThanOrEqual(10);
    });

    it("each category has required fields", () => {
      for (const cat of conversionRegistry) {
        expect(cat.id).toBeTruthy();
        expect(cat.name).toBeTruthy();
        expect(cat.pairs.length).toBeGreaterThan(0);
      }
    });

    it("each pair has unique id within category", () => {
      for (const cat of conversionRegistry) {
        const ids = cat.pairs.map((p) => p.id);
        expect(new Set(ids).size).toBe(ids.length);
      }
    });

    it("each linear pair defines factor > 0", () => {
      for (const cat of conversionRegistry) {
        for (const p of cat.pairs) {
          expect(typeof p.factor).toBe("number");
          if (p.type === "linear") {
            expect(p.factor).toBeGreaterThan(0);
          }
        }
      }
    });

    it("each pair defines from and to units", () => {
      for (const cat of conversionRegistry) {
        for (const p of cat.pairs) {
          expect(p.from.name).toBeTruthy();
          expect(p.from.symbol).toBeTruthy();
          expect(p.from.system).toMatch(/imperial|metric/);
          expect(p.to.name).toBeTruthy();
          expect(p.to.symbol).toBeTruthy();
          expect(p.to.system).toMatch(/imperial|metric/);
        }
      }
    });

    it("each pair defines quickPresets", () => {
      for (const cat of conversionRegistry) {
        for (const p of cat.pairs) {
          expect(p.quickPresets.length).toBeGreaterThan(0);
        }
      }
    });
  });
});

describe("getAllPairs", () => {
  it("returns all pairs with categoryId", () => {
    const pairs = getAllPairs();
    expect(pairs.length).toBeGreaterThan(50);
    for (const p of pairs) {
      expect(p.categoryId).toBeTruthy();
      expect(p.from.name).toBeTruthy();
    }
  });
});

describe("getPair", () => {
  it("finds existing pair", () => {
    const p = getPair("length", "feet-to-meters");
    expect(p).not.toBeNull();
    expect(p!.from.symbol).toBe("ft");
    expect(p!.to.symbol).toBe("m");
  });

  it("returns null for missing category", () => {
    expect(getPair("nonexistent", "stuff")).toBeNull();
  });

  it("returns null for missing slug", () => {
    expect(getPair("length", "planck-length")).toBeNull();
  });
});

describe("getCategory", () => {
  it("finds existing category", () => {
    const cat = getCategory("length");
    expect(cat).not.toBeNull();
    expect(cat!.name).toBe("Length & Distance");
  });

  it("returns null for missing category", () => {
    expect(getCategory("dark-matter")).toBeNull();
  });
});
