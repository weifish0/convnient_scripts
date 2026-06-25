import { describe, expect, it } from "vitest";
import { calculateTextStats } from "./text-stats";

describe("calculateTextStats", () => {
  it("counts mixed Chinese and English text", () => {
    const stats = calculateTextStats("你好 world\n第二行 test-case");

    expect(stats.chineseCharacters).toBe(5);
    expect(stats.englishWords).toBe(2);
    expect(stats.lines).toBe(2);
    expect(stats.nonEmptyLines).toBe(2);
    expect(stats.paragraphs).toBe(1);
    expect(stats.readingMinutes).toBe(1);
  });

  it("handles empty text", () => {
    expect(calculateTextStats("")).toMatchObject({
      characters: 0,
      charactersNoSpaces: 0,
      chineseCharacters: 0,
      englishWords: 0,
      lines: 0,
      nonEmptyLines: 0,
      paragraphs: 0,
      readingLabel: "0 分鐘",
    });
  });
});
