import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  contrastRatio,
  formatRgb,
  hexToRgb,
  makeSwatch,
  rgbToHsl,
} from '../../utils/colorTheory';
import { copyToClipboard } from '../../utils/storage';

export function FashionColorMatchingTool() {
  const [piece1, setPiece1] = useState('#35152D');
  const [piece2, setPiece2] = useState('#C98591');
  const [usePiece2, setUsePiece2] = useState(true);
  const [piece3, setPiece3] = useState('#C6A15B');
  const [usePiece3, setUsePiece3] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const analysis = useMemo(() => {
    const hsl1 = rgbToHsl(hexToRgb(piece1));
    const hsl2 = usePiece2 ? rgbToHsl(hexToRgb(piece2)) : null;

    let relationship = 'Single Base Piece — Building Matching Palettes';
    let contrastScore: number | null = null;
    let advice = 'Pair with warm ivory or espresso leather to keep the base shade as your focal point.';

    if (hsl2) {
      const diffRaw = Math.abs(hsl1.h - hsl2.h);
      const angle = Math.min(diffRaw, 360 - diffRaw);
      contrastScore = contrastRatio(piece1, piece2);

      if (angle <= 20) {
        relationship = 'Monochromatic / Tonal Pairing';
        advice = 'Elegant tonal column dressing. Vary fabric textures (wool, silk, knit) to maintain visual depth.';
      } else if (angle <= 55) {
        relationship = 'Analogous Harmony';
        advice = 'Smooth, editorial colour transition. Ground with a crisp light neutral or metallic accessory.';
      } else if (angle >= 150) {
        relationship = 'Complementary Contrast';
        advice = 'High-energy statement pairing. Let one colour cover ~65% of the outfit and use the second as an accent.';
      } else if (angle >= 100 && angle < 150) {
        relationship = 'Triadic / Balanced Dynamic';
        advice = 'Lively contrast that shines when softened with warm ivory, taupe, or dark charcoal.';
      } else {
        relationship = 'Warm-Cool Accent Bridge';
        advice = 'Add a shared neutral layer (blazer, coat, or footwear) to unify both shades seamlessly.';
      }
    }

    const complementary = [
      makeSwatch({ h: hsl1.h + 180, s: Math.max(22, Math.min(62, hsl1.s)), l: Math.max(30, Math.min(66, 98 - hsl1.l)) }, 'Complement 1', 'Opposite Accent'),
      makeSwatch({ h: hsl1.h + 150, s: Math.max(20, hsl1.s - 8), l: 55 }, 'Split A', 'Softer Counterpart'),
      makeSwatch({ h: hsl1.h + 210, s: Math.max(20, hsl1.s - 8), l: 42 }, 'Split B', 'Deep Counterpart'),
    ];

    const analogous = [
      makeSwatch({ h: hsl1.h - 30, s: Math.max(18, hsl1.s - 6), l: Math.min(72, hsl1.l + 16) }, 'Analogous -30°', 'Warm Companion'),
      makeSwatch({ h: hsl1.h + 30, s: Math.max(18, hsl1.s - 6), l: Math.max(24, hsl1.l - 6) }, 'Analogous +30°', 'Cool Companion'),
      makeSwatch({ h: hsl1.h, s: Math.max(10, hsl1.s - 20), l: 86 }, 'Tonal Tint', 'Soft Blouse / Lining'),
    ];

    const neutralBridges = [
      makeSwatch({ h: 38, s: 32, l: 93 }, 'Light Bridge', 'Warm Ivory'),
      makeSwatch({ h: 36, s: 38, l: 58 }, 'Metallic Bridge', 'Champagne Gold'),
      makeSwatch({ h: 30, s: 14, l: 22 }, 'Dark Bridge', 'Structured Espresso'),
    ];

    return { relationship, contrastScore, advice, complementary, analogous, neutralBridges };
  }, [piece1, piece2, usePiece2]);

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1400);
  };

  const handleReset = () => {
    setPiece1('#35152D');
    setPiece2('#C98591');
    setUsePiece2(true);
    setPiece3('#C6A15B');
    setUsePiece3(false);
  };

  const activePieces = [
    { label: 'Garment 1', hex: piece1 },
    ...(usePiece2 ? [{ label: 'Garment 2', hex: piece2 }] : []),
    ...(usePiece3 ? [{ label: 'Garment 3', hex: piece3 }] : []),
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">Garment 1 (Primary)</p>
          <div className="flex items-center gap-2.5">
            <input type="color" value={piece1} onChange={(e) => setPiece1(e.target.value.toUpperCase())} aria-label="Garment 1 colour" className="w-11 h-10 rounded-lg border border-[#29202A]/15 cursor-pointer bg-transparent p-0.5" />
            <div className="font-mono text-xs">
              <p className="font-bold">{piece1}</p>
              <p className="text-[#29202A]/60 dark:text-[#FAF7F2]/60">{formatRgb(hexToRgb(piece1))}</p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">Garment 2</p>
            <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
              <input type="checkbox" checked={usePiece2} onChange={(e) => setUsePiece2(e.target.checked)} className="accent-[#35152D]" />
              Active
            </label>
          </div>
          <div className={`flex items-center gap-2.5 ${!usePiece2 ? 'opacity-40 pointer-events-none' : ''}`}>
            <input type="color" value={piece2} onChange={(e) => setPiece2(e.target.value.toUpperCase())} aria-label="Garment 2 colour" className="w-11 h-10 rounded-lg border border-[#29202A]/15 cursor-pointer bg-transparent p-0.5" />
            <div className="font-mono text-xs">
              <p className="font-bold">{piece2}</p>
              <p className="text-[#29202A]/60 dark:text-[#FAF7F2]/60">{formatRgb(hexToRgb(piece2))}</p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">Garment 3 (Accent)</p>
            <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
              <input type="checkbox" checked={usePiece3} onChange={(e) => setUsePiece3(e.target.checked)} className="accent-[#35152D]" />
              Active
            </label>
          </div>
          <div className={`flex items-center gap-2.5 ${!usePiece3 ? 'opacity-40 pointer-events-none' : ''}`}>
            <input type="color" value={piece3} onChange={(e) => setPiece3(e.target.value.toUpperCase())} aria-label="Garment 3 colour" className="w-11 h-10 rounded-lg border border-[#29202A]/15 cursor-pointer bg-transparent p-0.5" />
            <div className="font-mono text-xs">
              <p className="font-bold">{piece3}</p>
              <p className="text-[#29202A]/60 dark:text-[#FAF7F2]/60">{formatRgb(hexToRgb(piece3))}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview & Harmony Readout */}
      <div className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
        <div className="flex h-16 rounded-xl overflow-hidden border border-black/10">
          {activePieces.map((p) => (
            <div key={p.label} className="flex-1" style={{ backgroundColor: p.hex }} title={`${p.label}: ${p.hex}`} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#35152D] dark:text-[#FAF7F2]">{analysis.relationship}</p>
            <p className="text-xs text-[#29202A]/75 dark:text-[#FAF7F2]/75 mt-0.5">{analysis.advice}</p>
          </div>
          <div className="flex items-center gap-3">
            {analysis.contrastScore !== null && (
              <span className="font-mono text-xs font-semibold text-[#C6A15B]">
                Contrast {analysis.contrastScore}:1
              </span>
            )}
            <button type="button" onClick={handleReset} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Matching Swatch Palettes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { title: 'Complementary Matches', list: analysis.complementary },
          { title: 'Analogous Matches', list: analysis.analogous },
          { title: 'Neutral Bridge Shades', list: analysis.neutralBridges },
        ].map((group) => (
          <div key={group.title} className="p-4 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">{group.title}</h3>
            <div className="space-y-2.5">
              {group.list.map((s, idx) => {
                const rgb = formatRgb(s.rgb);
                const id = `${group.title}-${idx}`;
                return (
                  <div key={id} className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-9 h-9 rounded-lg border border-black/10 shrink-0" style={{ backgroundColor: s.hex }} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{s.label}</p>
                        <p className="font-mono text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60 truncate">
                          {s.hex} · {rgb}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(`${s.hex} (${rgb})`, id)}
                      aria-label={`Copy ${s.hex}`}
                      className="p-1.5 rounded-lg border border-[#29202A]/10 dark:border-white/10 hover:border-[#C6A15B] cursor-pointer shrink-0"
                    >
                      {copiedId === id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
