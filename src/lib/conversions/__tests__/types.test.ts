import { describe, it, expect } from "vitest";
import { doConvert, doReverse } from "../types";

// ---------------------------------------------------------------------------
// doConvert
// ---------------------------------------------------------------------------

describe("doConvert", () => {
  describe("linear", () => {
    it("converts inches to cm (factor 2.54)", () => {
      expect(doConvert(1, { factor: 2.54, type: "linear" })).toBe(2.54);
    });

    it("converts feet to meters (factor 0.3048)", () => {
      expect(doConvert(3, { factor: 0.3048, type: "linear" })).toBeCloseTo(0.9144, 10);
    });

    it("handles zero input", () => {
      expect(doConvert(0, { factor: 100, type: "linear" })).toBe(0);
    });

    it("handles negative values", () => {
      expect(doConvert(-10, { factor: 2, type: "linear" })).toBe(-20);
    });

    it("handles very small factors", () => {
      expect(doConvert(1000000, { factor: 0.000001, type: "linear" })).toBe(1);
    });

    it("is consistent with doReverse", () => {
      const v = 42.5;
      const back = doReverse(doConvert(v, { factor: 2.54, type: "linear" }), { factor: 2.54, type: "linear" });
      expect(back).toBeCloseTo(v, 10);
    });
  });

  describe("fahrenheit-to-celsius", () => {
    it("freezing point: 32°F = 0°C", () => {
      expect(doConvert(32, { factor: 0, type: "fahrenheit-to-celsius" })).toBe(0);
    });

    it("boiling point: 212°F = 100°C", () => {
      expect(doConvert(212, { factor: 0, type: "fahrenheit-to-celsius" })).toBe(100);
    });

    it("body temp: 98.6°F = 37°C", () => {
      expect(doConvert(98.6, { factor: 0, type: "fahrenheit-to-celsius" })).toBeCloseTo(37, 5);
    });

    it("-40°F = -40°C (cross-over)", () => {
      expect(doConvert(-40, { factor: 0, type: "fahrenheit-to-celsius" })).toBeCloseTo(-40, 5);
    });

    it("absolute zero: -459.67°F = -273.15°C", () => {
      expect(doConvert(-459.67, { factor: 0, type: "fahrenheit-to-celsius" })).toBeCloseTo(-273.15, 5);
    });
  });

  describe("celsius-to-fahrenheit", () => {
    it("freezing point: 0°C = 32°F", () => {
      expect(doConvert(0, { factor: 0, type: "celsius-to-fahrenheit" })).toBe(32);
    });

    it("boiling point: 100°C = 212°F", () => {
      expect(doConvert(100, { factor: 0, type: "celsius-to-fahrenheit" })).toBe(212);
    });

    it("room temp: 20°C = 68°F", () => {
      expect(doConvert(20, { factor: 0, type: "celsius-to-fahrenheit" })).toBeCloseTo(68, 5);
    });

    it("cross-over: -40°C = -40°F", () => {
      expect(doConvert(-40, { factor: 0, type: "celsius-to-fahrenheit" })).toBeCloseTo(-40, 5);
    });

    it("roundtrip: F→C→F", () => {
      const original = 77;
      const celsius = doConvert(original, { factor: 0, type: "fahrenheit-to-celsius" });
      const back = doConvert(celsius, { factor: 0, type: "celsius-to-fahrenheit" });
      expect(back).toBeCloseTo(original, 10);
    });
  });

  describe("reciprocal", () => {
    it("MPG to L/100km: 25 MPG (US) = 9.408 L/100km", () => {
      const r = doConvert(25, { factor: 235.214583, type: "reciprocal" });
      expect(r).toBeCloseTo(235.214583 / 25, 6);
    });

    it("L/100km to MPG: 10 L/100km = 23.52 MPG (US)", () => {
      const r = doConvert(10, { factor: 235.214583, type: "reciprocal" });
      expect(r).toBeCloseTo(23.5214583, 6);
    });

    it("avoid division by zero in doConvert", () => {
      const r = doConvert(0, { factor: 235.214583, type: "reciprocal" });
      expect(r).toBe(Infinity);
    });
  });
});

// ---------------------------------------------------------------------------
// doReverse
// ---------------------------------------------------------------------------

describe("doReverse", () => {
  describe("linear", () => {
    it("reverses inches→cm", () => {
      expect(doReverse(2.54, { factor: 2.54, type: "linear" })).toBe(1);
    });

    it("reverses miles→km", () => {
      expect(doReverse(1.609344, { factor: 1.609344, type: "linear" })).toBe(1);
    });
  });

  describe("temperature", () => {
    it("fahrenheit-to-celsius reverse: 0°C → 32°F", () => {
      expect(doReverse(0, { factor: 0, type: "fahrenheit-to-celsius" })).toBe(32);
    });

    it("celsius-to-fahrenheit reverse: 32°F → 0°C", () => {
      expect(doReverse(32, { factor: 0, type: "celsius-to-fahrenheit" })).toBe(0);
    });

    it("roundtrip celsius→fahrenheit reverse", () => {
      const original = 100;
      const f = doConvert(original, { factor: 0, type: "celsius-to-fahrenheit" });
      const back = doReverse(f, { factor: 0, type: "celsius-to-fahrenheit" });
      expect(back).toBeCloseTo(original, 10);
    });
  });

  describe("reciprocal", () => {
    it("reciprocal reverse is same as forward", () => {
      const r1 = doConvert(25, { factor: 235.214583, type: "reciprocal" });
      const r2 = doReverse(25, { factor: 235.214583, type: "reciprocal" });
      expect(r1).toBe(r2);
    });
  });
});
