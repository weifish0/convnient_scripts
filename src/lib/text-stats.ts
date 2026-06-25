export type TextStats = {
  characters: number;
  charactersNoSpaces: number;
  chineseCharacters: number;
  englishWords: number;
  lines: number;
  nonEmptyLines: number;
  paragraphs: number;
  readingMinutes: number;
  readingLabel: string;
};

const chineseCharacterPattern = /\p{Script=Han}/gu;
const englishWordPattern = /[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g;

export function calculateTextStats(text: string): TextStats {
  const normalized = text.replace(/\r\n?/g, "\n");
  const trimmed = normalized.trim();
  const chineseCharacters = normalized.match(chineseCharacterPattern)?.length ?? 0;
  const englishWords = normalized.match(englishWordPattern)?.length ?? 0;
  const lines = normalized.length === 0 ? 0 : normalized.split("\n").length;
  const nonEmptyLines = normalized
    .split("\n")
    .filter((line) => line.trim().length > 0).length;
  const paragraphs =
    trimmed.length === 0
      ? 0
      : trimmed.split(/\n\s*\n/g).filter((paragraph) => paragraph.trim()).length;
  const estimatedMinutes = chineseCharacters / 500 + englishWords / 200;
  const readingMinutes = trimmed.length === 0 ? 0 : Math.max(1, Math.ceil(estimatedMinutes));

  return {
    characters: normalized.length,
    charactersNoSpaces: normalized.replace(/\s/g, "").length,
    chineseCharacters,
    englishWords,
    lines,
    nonEmptyLines,
    paragraphs,
    readingMinutes,
    readingLabel: readingMinutes === 0 ? "0 分鐘" : `${readingMinutes} 分鐘`,
  };
}
