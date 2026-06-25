export type RgbColor = {
  r: number;
  g: number;
  b: number;
};

export type HslColor = {
  h: number;
  s: number;
  l: number;
};

export type ParsedColor = {
  rgb: RgbColor;
  hsl: HslColor;
  hex: string;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const toHexPair = (value: number) =>
  clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");

export function rgbToHex({ r, g, b }: RgbColor) {
  return `#${toHexPair(r)}${toHexPair(g)}${toHexPair(b)}`.toUpperCase();
}

export function hexToRgb(input: string): RgbColor | null {
  const normalized = input.trim().replace(/^#/, "");
  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) return null;

  return {
    r: Number.parseInt(expanded.slice(0, 2), 16),
    g: Number.parseInt(expanded.slice(2, 4), 16),
    b: Number.parseInt(expanded.slice(4, 6), 16),
  };
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const red = clamp(r, 0, 255) / 255;
  const green = clamp(g, 0, 255) / 255;
  const blue = clamp(b, 0, 255) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;
  const delta = max - min;

  if (delta === 0) {
    return { h: 0, s: 0, l: Math.round(lightness * 100) };
  }

  const saturation =
    delta / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (max === red) hue = ((green - blue) / delta) % 6;
  if (max === green) hue = (blue - red) / delta + 2;
  if (max === blue) hue = (red - green) / delta + 4;

  return {
    h: Math.round((hue * 60 + 360) % 360),
    s: Math.round(saturation * 100),
    l: Math.round(lightness * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hue = ((h % 360) + 360) % 360;
  const saturation = clamp(s, 0, 100) / 100;
  const lightness = clamp(l, 0, 100) / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const match = lightness - chroma / 2;
  const [red, green, blue] =
    hue < 60
      ? [chroma, x, 0]
      : hue < 120
        ? [x, chroma, 0]
        : hue < 180
          ? [0, chroma, x]
          : hue < 240
            ? [0, x, chroma]
            : hue < 300
              ? [x, 0, chroma]
              : [chroma, 0, x];

  return {
    r: Math.round((red + match) * 255),
    g: Math.round((green + match) * 255),
    b: Math.round((blue + match) * 255),
  };
}

export function parseColor(input: string): ParsedColor | null {
  const value = input.trim();
  const hex = hexToRgb(value);
  if (hex) {
    const hsl = rgbToHsl(hex);
    return { rgb: hex, hsl, hex: rgbToHex(hex) };
  }

  const rgbMatch = value.match(/^rgba?\(([^)]+)\)$/i);
  if (rgbMatch) {
    const [r, g, b] = rgbMatch[1].split(",").map((part) => Number.parseFloat(part));
    if ([r, g, b].every(Number.isFinite)) {
      const rgb = {
        r: clamp(Math.round(r), 0, 255),
        g: clamp(Math.round(g), 0, 255),
        b: clamp(Math.round(b), 0, 255),
      };
      return { rgb, hsl: rgbToHsl(rgb), hex: rgbToHex(rgb) };
    }
  }

  const hslMatch = value.match(/^hsla?\(([^)]+)\)$/i);
  if (hslMatch) {
    const [h, s, l] = hslMatch[1]
      .split(",")
      .map((part) => Number.parseFloat(part.replace("%", "")));
    if ([h, s, l].every(Number.isFinite)) {
      const hsl = { h, s: clamp(s, 0, 100), l: clamp(l, 0, 100) };
      const rgb = hslToRgb(hsl);
      return { rgb, hsl: rgbToHsl(rgb), hex: rgbToHex(rgb) };
    }
  }

  return null;
}

export function relativeLuminance({ r, g, b }: RgbColor) {
  const channel = (value: number) => {
    const srgb = clamp(value, 0, 255) / 255;
    return srgb <= 0.03928
      ? srgb / 12.92
      : ((srgb + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(foreground: RgbColor, background: RgbColor) {
  const light = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const dark = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return Number(((light + 0.05) / (dark + 0.05)).toFixed(2));
}
