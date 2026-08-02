import { describe, it, expect } from "vitest";
import { getMultiConversions } from "../multi-convert";
import { lengthCategory } from "../conversions/length";
import { temperatureCategory } from "../conversions/temperature";
import { fuelCategory } from "../conversions/fuel";

function makePairs(cat: typeof lengthCategory) {
  return cat.pairs.map((p) => ({ ...p, categoryId: cat.id }));
}

describe("getMultiConversions", () => {
  describe("length category (linear)", () => {
    const pairs = makePairs(lengthCategory);

    it("returns all reachable units from Feet (imperial source)", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );

      // Direct: Feet → Meters. 2-hop via Meters: Yards.
      const names = results.map((r) => r.toName);
      expect(names).toContain("Meters");
      expect(names).toContain("Yards");
      expect(names).not.toContain("Feet"); // source excluded
    });

    it("returns all reachable units from Meters (metric source)", () => {
      const results = getMultiConversions(
        { name: "Meters", symbol: "m", system: "metric" },
        1,
        pairs,
        6
      );
      const names = results.map((r) => r.toName);
      // Direct edges from Meters → Feet, Meters → Yards
      expect(names).toContain("Feet");
      expect(names).toContain("Yards");
      expect(names).not.toContain("Meters"); // source excluded
    });

    it("each result has correct symbol and system", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      const meters = results.find((r) => r.toName === "Meters");
      expect(meters).toBeDefined();
      expect(meters!.toSymbol).toBe("m");
      expect(meters!.system).toBe("metric");

      const yards = results.find((r) => r.toName === "Yards");
      expect(yards).toBeDefined();
      expect(yards!.toSymbol).toBe("yd");
      expect(yards!.system).toBe("imperial");
    });

    it("sorts: metric alphabetically after imperial", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      const systems = results.map((r) => r.system);
      // imperial comes first, then metric
      const firstMetric = systems.indexOf("metric");
      if (firstMetric > 0) {
        for (let i = firstMetric; i < systems.length; i++) {
          expect(systems[i]).toBe("metric");
        }
      }
    });

    it("1 foot = 0.3048 meters", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      const meters = results.find((r) => r.toName === "Meters");
      expect(meters!.value).toBe(0.3048);
    });

    it("respects decimal parameter", () => {
      const r2 = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        2
      );
      const m2 = r2.find((r) => r.toName === "Meters");
      expect(m2!.value).toBe(0.3);
    });

    it("excludes source unit from results", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      expect(results.map((r) => r.toName)).not.toContain("Feet");
    });

    it("marks 2-hop results with via formula", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      const via = results.filter((r) => r.formula.startsWith("via "));
      expect(via.length).toBeGreaterThan(0);
      expect(via[0].formula).toMatch(/^via \w/);
    });
  });

  describe("temperature category (non-linear)", () => {
    const tPairs = temperatureCategory.pairs.map((p) => ({ ...p, categoryId: temperatureCategory.id }));

    it("returns only direct conversion (no 2-hop for non-linear)", () => {
      const results = getMultiConversions(
        { name: "Fahrenheit", symbol: "°F", system: "imperial" },
        68,
        tPairs,
        6
      );
      // Only Celsius, no 2-hop
      expect(results.length).toBe(1);
      expect(results[0].toName).toBe("Celsius");
      expect(results[0].value).toBe(20);
    });
  });

  describe("fuel economy category (reciprocal)", () => {
    const fPairs = fuelCategory.pairs.map((p) => ({ ...p, categoryId: fuelCategory.id }));

    it("returns only direct conversions (no 2-hop for reciprocal)", () => {
      const results = getMultiConversions(
        { name: "Liters per 100 km", symbol: "L/100km", system: "metric" },
        10,
        fPairs,
        4
      );
      expect(results.length).toBe(2);
      expect(results.map((r) => r.toName)).toContain("Miles per Gallon (US)");
      expect(results.map((r) => r.toName)).toContain("Miles per Gallon (UK)");
    });
  });

  describe("edge cases", () => {
    const pairs = makePairs(lengthCategory);

    it("zero value", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        0,
        pairs,
        4
      );
      expect(results.length).toBeGreaterThan(0);
      for (const r of results) {
        expect(r.value).toBe(0);
      }
    });

    it("negative value", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        -1,
        pairs,
        4
      );
      const m = results.find((r) => r.toName === "Meters");
      expect(m!.value).toBe(-0.3048);
    });

    it("empty pairs returns empty results", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        [],
        4
      );
      expect(results).toEqual([]);
    });

    it("unknown source unit returns empty", () => {
      const results = getMultiConversions(
        { name: "Cubits", symbol: "cu", system: "imperial" },
        1,
        pairs,
        4
      );
      expect(results).toEqual([]);
    });
  });

  describe("conversion accuracy", () => {
    const pairs = makePairs(lengthCategory);

    it("1 inch to cm is 2.54", () => {
      const results = getMultiConversions(
        { name: "Inches", symbol: "in", system: "imperial" },
        1,
        pairs,
        6
      );
      const cm = results.find((r) => r.toName === "Centimeters");
      expect(cm!.value).toBe(2.54);
    });

    it("2-hop: 1 foot via meters to yards = 0.3333...", () => {
      const results = getMultiConversions(
        { name: "Feet", symbol: "ft", system: "imperial" },
        1,
        pairs,
        6
      );
      const yards = results.find((r) => r.toName === "Yards");
      expect(yards).toBeDefined();
      // 1 ft = 0.3048 m, 1 m = 1.09361 yd → 0.3048 * 1.09361 ≈ 0.3333
      expect(yards!.value).toBeCloseTo(1 / 3, 2);
    });
  });
});
