import { describe, expect, it } from "vitest";
import { contrastRatio, hexToRgb, parseColor, rgbToHex, rgbToHsl } from "./color";

describe("color utilities", () => {
  it("converts hex and rgb", () => {
    expect(hexToRgb("#0EA5E9")).toEqual({ r: 14, g: 165, b: 233 });
    expect(rgbToHex({ r: 14, g: 165, b: 233 })).toBe("#0EA5E9");
  });

  it("converts rgb to hsl", () => {
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({ h: 0, s: 100, l: 50 });
  });

  it("parses css color functions", () => {
    expect(parseColor("rgb(14, 165, 233)")?.hex).toBe("#0EA5E9");
    expect(parseColor("hsl(199, 89%, 48%)")?.rgb).toEqual({ r: 13, g: 162, b: 231 });
  });

  it("calculates contrast ratio", () => {
    expect(contrastRatio({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 })).toBe(21);
  });
});
