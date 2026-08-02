import { describe, it, expect } from "vitest";
import { formatNumber, preciseRound } from "../utils";

describe("preciseRound", () => {
  it("rounds to integer at 0 decimals", () => {
    expect(preciseRound(3.14159, 0)).toBe(3);
    expect(preciseRound(3.9, 0)).toBe(4);
  });

  it("rounds to 2 decimals", () => {
    expect(preciseRound(3.14159, 2)).toBe(3.14);
    expect(preciseRound(3.145, 2)).toBe(3.15);
  });

  it("rounds to 4 decimals", () => {
    expect(preciseRound(0.3048, 4)).toBe(0.3048);
  });

  it("handles very small numbers", () => {
    expect(preciseRound(0.00001234567, 6)).toBe(0.000012);
  });

  it("handles large numbers", () => {
    expect(preciseRound(1234567.8912, 2)).toBe(1234567.89);
  });

  it("handles zero", () => {
    expect(preciseRound(0, 5)).toBe(0);
  });
});

describe("formatNumber", () => {
  it("formats integers without decimal", () => {
    expect(formatNumber(10, 0)).toBe("10");
  });

  it("formats with decimal places", () => {
    expect(formatNumber(2.54, 6)).toBe("2.54");
  });

  it("trims trailing zeros", () => {
    expect(formatNumber(1.5000, 6)).toBe("1.5");
  });

  it("keeps significant decimals", () => {
    expect(formatNumber(1.23456, 3)).toBe("1.235");
  });

  it("formats with thousand separators", () => {
    expect(formatNumber(1234567.89, 6)).toBe("1,234,567.89");
  });

  it("formats large integers with commas", () => {
    expect(formatNumber(1000000, 0)).toBe("1,000,000");
  });

  it("handles all-zero decimals", () => {
    expect(formatNumber(100.0, 6)).toBe("100");
  });

  it("handles negative numbers", () => {
    expect(formatNumber(-1234.56, 6)).toBe("-1,234.56");
  });

  it("respects maxDecimals", () => {
    expect(formatNumber(Math.PI, 2)).toBe("3.14");
  });

  it("handles zero", () => {
    expect(formatNumber(0, 4)).toBe("0");
  });

  it("handles very small numbers", () => {
    expect(formatNumber(0.001, 6)).toBe("0.001");
  });

  it("handles 1/3 without infinite digits", () => {
    const r = formatNumber(1 / 3, 4);
    expect(r).toBe("0.3333");
  });
});
