import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  CURATED_FASHION_COLORS,
  formatRgb,
  generateOutfitHarmony,
  getContrastText,
  HarmonyType,
  normalizeHex,
} from '../../utils/colorTheory';
import { copyToClipboard, downloadTextFile } from '../../utils/storage';

const HARMONY_OPTIONS: { id: HarmonyType; label: string; desc: string }[] = [
  { id: 'luxury-neutral', label: 'Luxury Neutral', desc: 'Anchors your piece with ivory, champagne, and espresso' },
  { id: 'complementary', label: 'Complementary', desc: 'Opposite hues on the wheel for crisp editorial contrast' },
  { id: 'analogous', label: 'Analogous', desc: 'Adjacent colour-wheel neighbours for fluid elegance' },
  { id: 'triadic', label: 'Triadic', desc: 'Balanced 120° trio grounded by classic neutrals' },
  { id: 'split-complementary', label: 'Split Complementary', desc: 'Softer contrast pairing two hues beside the complement' },
  { id: 'monochromatic', label: 'Monochromatic', desc: 'Layered tonal depth from a single base hue' },
];

export function OutfitColorCombinationGenerator() {
  const [baseHex, setBaseHex] = useState('#35152D');
  const [hexInput, setHexInput] = useState('#35152D');
  const [harmony, setHarmony] = useState<HarmonyType>('luxury-neutral');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const swatches = useMemo(() => generateOutfitHarmony(baseHex, harmony), [baseHex, harmony]);

  const handleHexChange = (val: string) => {
    setHexInput(val);
    const cleaned = val.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned) || /^[0-9a-fA-F]{3}$/.test(cleaned)) {
      setBaseHex(normalizeHex(val));
      setError('');
    } else if (val.trim().length > 0) {
      setError('Enter a valid 3- or 6-character HEX code (e.g. #35152D).');
    }
  };

  const handlePickPreset = (hex: string) => {
    setBaseHex(hex);
    setHexInput(hex);
    setError('');
  };

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleExport = () => {
    const lines = [
      `RajFashionBox — Outfit Color Combination (${harmony.toUpperCase()})`,
      `Base Garment Color: ${baseHex}`,
      '',
      ...swatches.map(
        (s, i) => `${i + 1}. ${s.role} (${s.label}): ${s.hex} | ${formatRgb(s.rgb)} | hsl(${s.hsl.h}, ${s.hsl.s}%, ${s.hsl.l}%)`
      ),
    ];
    downloadTextFile(`outfit-palette-${baseHex.slice(1)}.txt`, lines.join('\n'));
  };

  const handleReset = () => {
    setBaseHex('#35152D');
    setHexInput('#35152D');
    setHarmony('luxury-neutral');
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <label htmlFor="base-color-hex" className="block text-sm font-semibold mb-2">
              Base Garment Colour
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Choose base clothing colour"
                value={baseHex}
                onChange={(e) => handlePickPreset(e.target.value.toUpperCase())}
                className="w-12 h-11 rounded-xl border border-[#29202A]/15 dark:border-white/15 bg-transparent cursor-pointer shrink-0 p-1"
              />
              <input
                id="base-color-hex"
                type="text"
                value={hexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                placeholder="#35152D"
                className="w-full h-11 px-3.5 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:border-[#35152D] dark:focus:border-[#C6A15B] focus:outline-none"
              />
            </div>
            {error && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{error}</p>}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#29202A]/60 dark:text-[#FAF7F2]/60 mb-2.5">
              Curated Wardrobe Shades
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {CURATED_FASHION_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => handlePickPreset(c.hex)}
                  title={`${c.name} (${c.hex})`}
                  className={`group flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-all cursor-pointer ${
                    baseHex === c.hex
                      ? 'border-[#35152D] dark:border-[#C6A15B] bg-[#FAF7F2] dark:bg-white/5'
                      : 'border-transparent hover:border-[#29202A]/15 dark:hover:border-white/15'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-lg border border-black/10 shadow-2xs"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-[10px] truncate w-full text-center text-[#29202A]/75 dark:text-[#FAF7F2]/75">
                    {c.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Colour Harmony Rule</label>
            <div className="grid grid-cols-2 gap-2">
              {HARMONY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setHarmony(opt.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold border transition-colors cursor-pointer ${
                    harmony === opt.id
                      ? 'bg-[#35152D] text-[#FAF7F2] border-[#35152D] dark:bg-[#C6A15B] dark:text-[#17111A] dark:border-[#C6A15B]'
                      : 'bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A] dark:text-[#FAF7F2] border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65">
              {HARMONY_OPTIONS.find((h) => h.id === harmony)?.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] dark:hover:bg-[#d5b36e] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export Palette
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 hover:bg-[#FAF7F2] dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Swatch Output */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex h-28 rounded-2xl overflow-hidden border border-[#29202A]/10 dark:border-white/10">
            {swatches.map((swatch, idx) => (
              <div
                key={`${swatch.hex}-${idx}`}
                className="flex-1 flex flex-col justify-end p-2.5 transition-all"
                style={{ backgroundColor: swatch.hex, color: getContrastText(swatch.hex) }}
              >
                <span className="font-mono text-[11px] font-semibold opacity-95">{swatch.hex}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {swatches.map((swatch, idx) => {
              const rgbText = formatRgb(swatch.rgb);
              return (
                <div
                  key={`${swatch.role}-${idx}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10"
                >
                  <div
                    className="w-14 h-14 rounded-xl shrink-0 border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                      {swatch.role}
                    </p>
                    <p className="text-sm font-semibold truncate">{swatch.label}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(swatch.hex, `hex-${idx}`)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[11px] bg-white dark:bg-[#241A29] border border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B] cursor-pointer"
                      >
                        {copiedId === `hex-${idx}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        {swatch.hex}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(rgbText, `rgb-${idx}`)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[11px] bg-white dark:bg-[#241A29] border border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B] cursor-pointer"
                      >
                        {copiedId === `rgb-${idx}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        {rgbText}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[#35152D]/[0.04] dark:bg-[#C6A15B]/[0.07] border border-[#35152D]/10 dark:border-[#C6A15B]/20 text-sm">
            <p className="font-semibold text-[#35152D] dark:text-[#C6A15B] mb-1">
              Suggested Outfit Application (60-30-10 Proportion)
            </p>
            <p className="text-[#29202A]/78 dark:text-[#FAF7F2]/78 leading-relaxed">
              Use <span className="font-mono font-semibold">{swatches[0].hex}</span> as your primary silhouette (jacket, dress, or trousers), balance roughly 30% of the look with <span className="font-mono font-semibold">{swatches[2].hex}</span> or <span className="font-mono font-semibold">{swatches[3].hex}</span>, and reserve <span className="font-mono font-semibold">{swatches[1].hex}</span> plus <span className="font-mono font-semibold">{swatches[4].hex}</span> for scarf, bag, or jewellery accents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
