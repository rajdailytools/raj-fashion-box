import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Info, RotateCcw } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../../utils/storage';

type Undertone = 'warm' | 'cool' | 'neutral' | 'olive' | 'unsure';
type HairDepth = 'light' | 'medium-warm' | 'medium-ash' | 'deep' | 'auburn' | 'silver';
type EyeShade = 'deep-brown' | 'hazel-amber' | 'green' | 'blue-grey';

interface PaletteProfile {
  season: string;
  summary: string;
  metals: string;
  neutrals: { name: string; hex: string }[];
  accents: { name: string; hex: string }[];
  stylingTip: string;
}

const PALETTES: Record<string, PaletteProfile> = {
  deepWinter: {
    season: 'Deep Winter Direction',
    summary: 'Rich, cool-leaning jewel tones paired with crisp light contrast and structured dark neutrals.',
    metals: 'Polished Silver, White Gold, Platinum, or Cool Brushed Champagne',
    neutrals: [
      { name: 'Midnight Plum', hex: '#35152D' },
      { name: 'Crisp Ivory', hex: '#F7F4F0' },
      { name: 'Deep Charcoal', hex: '#28262C' },
      { name: 'Midnight Navy', hex: '#1B253A' },
    ],
    accents: [
      { name: 'Emerald Jewel', hex: '#165B4B' },
      { name: 'Ruby Berry', hex: '#881E3B' },
      { name: 'Icy Dusty Rose', hex: '#C98591' },
      { name: 'Sapphire', hex: '#23427A' },
      { name: 'Cool Amethyst', hex: '#5D3466' },
      { name: 'Steel Blue', hex: '#4B6782' },
    ],
    stylingTip: 'Pair deep saturated outerwear with bright ivory tops near the face for crisp, modern contrast.',
  },
  softSummer: {
    season: 'Soft Summer Direction',
    summary: 'Muted, cool-to-neutral watercolour shades with low harshness and refined dusty elegance.',
    metals: 'Brushed Silver, Rose Gold, Pewter, Soft Champagne',
    neutrals: [
      { name: 'Dove Grey', hex: '#9E9BA3' },
      { name: 'Soft Alabaster', hex: '#F4F1EC' },
      { name: 'Muted Slate', hex: '#4B5563' },
      { name: 'Taupe Cocoa', hex: '#7A6C6B' },
    ],
    accents: [
      { name: 'Dusty Rose', hex: '#C98591' },
      { name: 'Muted Mauve', hex: '#936B7C' },
      { name: 'Eucalyptus Sage', hex: '#7F978A' },
      { name: 'Periwinkle Mist', hex: '#798CB5' },
      { name: 'Plum Smoke', hex: '#593B4F' },
      { name: 'Powder Blue', hex: '#94B0C2' },
    ],
    stylingTip: 'Blend tonal layers with soft textures like cashmere, brushed wool, and matte silk rather than stark jet black.',
  },
  warmAutumn: {
    season: 'Rich Autumn Direction',
    summary: 'Earthy, golden-warm tones and luxurious textured neutrals that mirror sunlit bronze and amber.',
    metals: 'Champagne Gold, Antique Brass, Warm Bronze',
    neutrals: [
      { name: 'Warm Camel', hex: '#B98E62' },
      { name: 'Espresso', hex: '#3D2B24' },
      { name: 'Cream Silk', hex: '#F4EDE1' },
      { name: 'Warm Olive', hex: '#565A38' },
    ],
    accents: [
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Terracotta', hex: '#B45A45' },
      { name: 'Deep Moss', hex: '#2F5241' },
      { name: 'Spiced Plum', hex: '#5A2A3B' },
      { name: 'Burnt Ochre', hex: '#BA7E34' },
      { name: 'Warm Teal', hex: '#256066' },
    ],
    stylingTip: 'Swap stark optic white for warm cream or champagne tones to keep layered outfits cohesive.',
  },
  trueSpring: {
    season: 'Luminous Spring Direction',
    summary: 'Clear, sunlit warm-neutral colours with uplifting clarity and lightweight ivory foundations.',
    metals: 'Light Gold, Champagne Gold, Warm Rose Gold',
    neutrals: [
      { name: 'Warm Ivory', hex: '#FAF4E8' },
      { name: 'Sandstone', hex: '#D3BE9E' },
      { name: 'Warm Navy', hex: '#243A59' },
      { name: 'Milk Chocolate', hex: '#634739' },
    ],
    accents: [
      { name: 'Coral Blush', hex: '#D97B73' },
      { name: 'Champagne Honey', hex: '#CFA455' },
      { name: 'Fresh Leaf', hex: '#568B66' },
      { name: 'Warm Aqua', hex: '#549FA6' },
      { name: 'Peach Silk', hex: '#E3A98E' },
      { name: 'Soft Violet', hex: '#86699E' },
    ],
    stylingTip: 'Keep heavy dark fabrics below the waist and position clearer, luminous tones near your neckline.',
  },
  balancedUniversal: {
    season: 'Balanced Neutral-Editorial Direction',
    summary: 'Versatile temperature-balanced shades designed to adapt comfortably across shifting light and personal mood.',
    metals: 'Mixed Champagne Gold & Brushed Silver',
    neutrals: [
      { name: 'Midnight Plum', hex: '#35152D' },
      { name: 'Warm Ivory', hex: '#FAF7F2' },
      { name: 'Stone Taupe', hex: '#8E847C' },
      { name: 'Soft Charcoal', hex: '#3B353D' },
    ],
    accents: [
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Dusty Rose', hex: '#C98591' },
      { name: 'Deep Pine', hex: '#284C42' },
      { name: 'Muted Slate Blue', hex: '#4B6580' },
      { name: 'Burgundy Wine', hex: '#6E263A' },
      { name: 'Soft Sage', hex: '#839784' },
    ],
    stylingTip: 'Start with balanced neutrals and experiment with one warm or cool scarf near your face in natural window light.',
  },
};

export function PersonalColorPaletteFinder() {
  const [undertone, setUndertone] = useState<Undertone>('neutral');
  const [hair, setHair] = useState<HairDepth>('deep');
  const [eyes, setEyes] = useState<EyeShade>('deep-brown');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const result = useMemo<PaletteProfile>(() => {
    if (undertone === 'unsure') return PALETTES.balancedUniversal;
    if (undertone === 'cool') {
      if (hair === 'deep' || hair === 'silver' || eyes === 'deep-brown') return PALETTES.deepWinter;
      return PALETTES.softSummer;
    }
    if (undertone === 'warm') {
      if (hair === 'light' || eyes === 'blue-grey') return PALETTES.trueSpring;
      return PALETTES.warmAutumn;
    }
    if (undertone === 'olive') {
      return hair === 'deep' ? PALETTES.deepWinter : PALETTES.warmAutumn;
    }
    // Neutral
    if (hair === 'medium-ash' || hair === 'silver') return PALETTES.softSummer;
    if (hair === 'auburn' || hair === 'medium-warm') return PALETTES.warmAutumn;
    return PALETTES.balancedUniversal;
  }, [undertone, hair, eyes]);

  const handleCopy = async (hex: string) => {
    await copyToClipboard(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const handleExport = () => {
    const lines = [
      `RajFashionBox — Personal Color Palette Suggestion`,
      `Suggested Direction: ${result.season}`,
      `Note: Suggestions are approximate and subjective styling guidance.`,
      `Inputs: Undertone=${undertone}, Hair=${hair}, Eyes=${eyes}`,
      '',
      `Suggested Metals: ${result.metals}`,
      '',
      'Core Neutrals:',
      ...result.neutrals.map((c) => `- ${c.name}: ${c.hex}`),
      '',
      'Signature Accents:',
      ...result.accents.map((c) => `- ${c.name}: ${c.hex}`),
    ];
    downloadTextFile('personal-color-palette.txt', lines.join('\n'));
  };

  const handleReset = () => {
    setUndertone('neutral');
    setHair('deep');
    setEyes('deep-brown');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="undertone-select" className="block text-sm font-semibold mb-1.5">
            Skin Undertone (Optional)
          </label>
          <select
            id="undertone-select"
            value={undertone}
            onChange={(e) => setUndertone(e.target.value as Undertone)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          >
            <option value="neutral">Neutral (Both gold & silver work)</option>
            <option value="warm">Warm (Golden / Peachy undertones)</option>
            <option value="cool">Cool (Rosy / Bluish undertones)</option>
            <option value="olive">Olive (Muted green-neutral cast)</option>
            <option value="unsure">Unsure / Skip undertone</option>
          </select>
        </div>

        <div>
          <label htmlFor="hair-select" className="block text-sm font-semibold mb-1.5">
            Hair Colour &amp; Depth
          </label>
          <select
            id="hair-select"
            value={hair}
            onChange={(e) => setHair(e.target.value as HairDepth)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          >
            <option value="deep">Deep Espresso / Black</option>
            <option value="medium-warm">Chestnut / Warm Brown</option>
            <option value="medium-ash">Ash Brown / Cool Taupe</option>
            <option value="light">Light Blonde / Golden</option>
            <option value="auburn">Auburn / Copper Red</option>
            <option value="silver">Silver / Soft Grey</option>
          </select>
        </div>

        <div>
          <label htmlFor="eye-select" className="block text-sm font-semibold mb-1.5">
            Eye Shade
          </label>
          <select
            id="eye-select"
            value={eyes}
            onChange={(e) => setEyes(e.target.value as EyeShade)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          >
            <option value="deep-brown">Dark Brown / Espresso</option>
            <option value="hazel-amber">Hazel / Warm Amber</option>
            <option value="green">Green / Olive</option>
            <option value="blue-grey">Blue / Cool Grey</option>
          </select>
        </div>
      </div>

      {/* Result Showcase */}
      <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Suggested Palette Direction
            </p>
            <h3 className="text-xl font-bold text-[#35152D] dark:text-[#FAF7F2] mt-0.5">
              {result.season}
            </h3>
            <p className="text-sm text-[#29202A]/75 dark:text-[#FAF7F2]/75 mt-1">{result.summary}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#29202A]/60 dark:text-[#FAF7F2]/60 mb-2.5">
            Core Wardrobe Neutrals (Click to Copy HEX)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {result.neutrals.map((item) => (
              <button
                key={item.hex}
                type="button"
                onClick={() => handleCopy(item.hex)}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 hover:border-[#C6A15B] transition-colors text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg border border-black/10 shrink-0" style={{ backgroundColor: item.hex }} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60 flex items-center gap-1">
                    {copiedHex === item.hex ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    {item.hex}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#29202A]/60 dark:text-[#FAF7F2]/60 mb-2.5">
            Accent &amp; Statement Colours
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {result.accents.map((item) => (
              <button
                key={item.hex}
                type="button"
                onClick={() => handleCopy(item.hex)}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 hover:border-[#C6A15B] transition-colors text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg border border-black/10 shrink-0" style={{ backgroundColor: item.hex }} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60 flex items-center gap-1">
                    {copiedHex === item.hex ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    {item.hex}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#29202A]/10 dark:border-white/10 text-sm">
          <div>
            <p className="font-semibold text-xs uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Hardware &amp; Jewellery Tone
            </p>
            <p className="mt-1 text-[#29202A]/80 dark:text-[#FAF7F2]/80">{result.metals}</p>
          </div>
          <div>
            <p className="font-semibold text-xs uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Styling Note
            </p>
            <p className="mt-1 text-[#29202A]/80 dark:text-[#FAF7F2]/80">{result.stylingTip}</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed text-[#29202A]/85 dark:text-[#FAF7F2]/85">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Subjective Styling Disclaimer:</strong> Personal colour palettes are approximate and subjective creative tools, not scientifically definitive diagnoses. Natural daylight, fabric texture, and personal confidence always come first.
        </p>
      </div>
    </div>
  );
}
