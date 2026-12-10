export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ColorSwatch {
  hex: string;
  rgb: RGB;
  hsl: HSL;
  role: string;
  label: string;
}

export function normalizeHex(input: string): string {
  let clean = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return '#35152D';
  }
  return `#${clean.toUpperCase()}`;
}

export function hexToRgb(hex: string): RGB {
  const norm = normalizeHex(hex).slice(1);
  return {
    r: parseInt(norm.slice(0, 2), 16),
    g: parseInt(norm.slice(2, 4), 16),
    b: parseInt(norm.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h *= 60;
  }

  return {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hn < 60) {
    r1 = c; g1 = x; b1 = 0;
  } else if (hn < 120) {
    r1 = x; g1 = c; b1 = 0;
  } else if (hn < 180) {
    r1 = 0; g1 = c; b1 = x;
  } else if (hn < 240) {
    r1 = 0; g1 = x; b1 = c;
  } else if (hn < 300) {
    r1 = x; g1 = 0; b1 = c;
  } else {
    r1 = c; g1 = 0; b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function getContrastText(hex: string): '#FFFFFF' | '#29202A' {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#29202A' : '#FFFFFF';
}

export function relativeLuminance({ r, g, b }: RGB): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexToRgb(hexA));
  const l2 = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function makeSwatch(hsl: HSL, role: string, label: string): ColorSwatch {
  const normalizedHsl: HSL = {
    h: ((Math.round(hsl.h) % 360) + 360) % 360,
    s: Math.max(0, Math.min(100, Math.round(hsl.s))),
    l: Math.max(4, Math.min(96, Math.round(hsl.l))),
  };
  const rgb = hslToRgb(normalizedHsl);
  const hex = rgbToHex(rgb);
  return { hex, rgb, hsl: normalizedHsl, role, label };
}

export type HarmonyType =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'monochromatic'
  | 'luxury-neutral';

export function generateOutfitHarmony(baseHex: string, harmony: HarmonyType): ColorSwatch[] {
  const baseRgb = hexToRgb(baseHex);
  const base = rgbToHsl(baseRgb);
  const baseSwatch = makeSwatch(base, 'Primary Piece', 'Base Garment');

  switch (harmony) {
    case 'complementary':
      return [
        baseSwatch,
        makeSwatch({ h: base.h + 180, s: Math.max(22, Math.min(68, base.s)), l: Math.max(28, Math.min(62, 100 - base.l)) }, 'Statement Contrast', 'Complementary Accent'),
        makeSwatch({ h: base.h, s: Math.min(20, base.s), l: 92 }, 'Balancing Layer', 'Soft Neutral Base'),
        makeSwatch({ h: base.h + 180, s: Math.min(25, base.s), l: 24 }, 'Grounding Piece', 'Deep Anchor Tone'),
        makeSwatch({ h: 39, s: 44, l: 58 }, 'Hardware & Jewellery', 'Champagne Metallic'),
      ];
    case 'analogous':
      return [
        baseSwatch,
        makeSwatch({ h: base.h - 28, s: Math.max(20, base.s - 6), l: Math.min(72, base.l + 14) }, 'Harmonious Top/Scarf', 'Warm Neighbor'),
        makeSwatch({ h: base.h + 28, s: Math.max(18, base.s - 8), l: Math.max(22, base.l - 10) }, 'Structured Outer Layer', 'Cool Neighbor'),
        makeSwatch({ h: base.h, s: 12, l: 94 }, 'Light Neutral', 'Ivory Companion'),
        makeSwatch({ h: base.h + 15, s: 18, l: 20 }, 'Footwear & Belt', 'Deep Espresso/Charcoal'),
      ];
    case 'triadic':
      return [
        baseSwatch,
        makeSwatch({ h: base.h + 120, s: Math.max(22, Math.min(55, base.s - 10)), l: Math.min(64, Math.max(32, base.l + 10)) }, 'Secondary Garment', 'Triadic Harmony 1'),
        makeSwatch({ h: base.h + 240, s: Math.max(20, Math.min(50, base.s - 12)), l: Math.min(68, Math.max(28, base.l + 16)) }, 'Accessory Accent', 'Triadic Harmony 2'),
        makeSwatch({ h: base.h, s: 10, l: 93 }, 'Neutral Bridge', 'Crisp Light Neutral'),
        makeSwatch({ h: base.h, s: 15, l: 18 }, 'Grounding Footwear', 'Classic Dark Neutral'),
      ];
    case 'split-complementary':
      return [
        baseSwatch,
        makeSwatch({ h: base.h + 150, s: Math.max(20, Math.min(60, base.s)), l: Math.max(30, Math.min(68, base.l + 14)) }, 'Accent Piece', 'Split Complement A'),
        makeSwatch({ h: base.h + 210, s: Math.max(20, Math.min(55, base.s - 6)), l: Math.max(26, Math.min(64, base.l + 8)) }, 'Bag or Scarf', 'Split Complement B'),
        makeSwatch({ h: 36, s: 24, l: 91 }, 'Shirt / Lining', 'Warm Alabaster'),
        makeSwatch({ h: base.h, s: 16, l: 20 }, 'Trousers / Shoes', 'Dark Structural Base'),
      ];
    case 'monochromatic':
      return [
        makeSwatch({ h: base.h, s: Math.min(100, base.s + 6), l: Math.max(14, base.l - 20) }, 'Outerwear / Bottom', 'Deepest Shade'),
        baseSwatch,
        makeSwatch({ h: base.h, s: Math.max(12, base.s - 10), l: Math.min(76, base.l + 18) }, 'Mid Layer / Knit', 'Soft Mid-Tone'),
        makeSwatch({ h: base.h, s: Math.max(8, base.s - 18), l: Math.min(92, base.l + 34) }, 'Blouse / Shirt', 'Lightest Tint'),
        makeSwatch({ h: 38, s: 36, l: 60 }, 'Metallic Detail', 'Brushed Gold Finish'),
      ];
    case 'luxury-neutral':
    default:
      return [
        baseSwatch,
        makeSwatch({ h: 38, s: 34, l: 92 }, 'Primary Neutral', 'Warm Ivory'),
        makeSwatch({ h: 38, s: 44, l: 58 }, 'Accent Hardware', 'Champagne Gold'),
        makeSwatch({ h: base.h, s: Math.min(26, Math.max(12, base.s - 18)), l: 64 }, 'Soft Contrast', 'Muted Editorial Accent'),
        makeSwatch({ h: 28, s: 18, l: 19 }, 'Structured Leather', 'Rich Espresso'),
      ];
  }
}

export const CURATED_FASHION_COLORS = [
  { name: 'Midnight Plum', hex: '#35152D' },
  { name: 'Champagne Gold', hex: '#C6A15B' },
  { name: 'Dusty Rose', hex: '#C98591' },
  { name: 'Classic Navy', hex: '#1D2D44' },
  { name: 'Forest Emerald', hex: '#1F4D3D' },
  { name: 'Camel Trench', hex: '#B98E62' },
  { name: 'Burgundy Wine', hex: '#6A1E2E' },
  { name: 'Warm Charcoal', hex: '#38343A' },
  { name: 'Soft Sage', hex: '#889B87' },
  { name: 'Ivory Silk', hex: '#F3ECE2' },
  { name: 'Terracotta Clay', hex: '#B45A45' },
  { name: 'Slate Blue', hex: '#4F6D8A' },
];
