import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import { KIDS_SHOE_CHART, MENS_SHOE_CHART, WOMENS_SHOE_CHART } from '../../utils/sizingCharts';
import { copyToClipboard } from '../../utils/storage';

type Audience = 'women' | 'men' | 'children';
type Mode = 'foot-cm' | 'size';
type System = 'us' | 'uk' | 'eu' | 'jp';

export function ShoeSizeConverter() {
  const [audience, setAudience] = useState<Audience>('women');
  const [mode, setMode] = useState<Mode>('foot-cm');
  const [footCm, setFootCm] = useState('24.5');
  const [sourceSystem, setSourceSystem] = useState<System>('us');
  const [selectedIndex, setSelectedIndex] = useState(5);
  const [copied, setCopied] = useState(false);

  const chart =
    audience === 'women'
      ? WOMENS_SHOE_CHART
      : audience === 'men'
      ? MENS_SHOE_CHART
      : KIDS_SHOE_CHART;

  const activeRow = useMemo(() => {
    if (mode === 'size') {
      return { error: null, row: chart[Math.min(selectedIndex, chart.length - 1)] };
    }
    const val = parseFloat(footCm);
    const min = chart[0].cm - 0.8;
    const max = chart[chart.length - 1].cm + 0.8;
    if (!Number.isFinite(val) || val < min || val > max) {
      return {
        error: `Enter a foot length between ${chart[0].cm} cm and ${chart[chart.length - 1].cm} cm for the ${audience} chart.`,
        row: null,
      };
    }
    let best = chart[0];
    let dist = Infinity;
    for (const r of chart) {
      const d = Math.abs(r.cm - val);
      if (d < dist) {
        dist = d;
        best = r;
      }
    }
    return { error: null, row: best };
  }, [mode, footCm, chart, selectedIndex, audience]);

  const handleAudienceChange = (next: Audience) => {
    setAudience(next);
    setSelectedIndex(4);
    setFootCm(next === 'women' ? '24.5' : next === 'men' ? '27.0' : '18.0');
  };

  const handleCopy = async () => {
    if (!activeRow.row) return;
    const r = activeRow.row;
    await copyToClipboard(`Shoe Size (${audience}): US ${r.us} | UK ${r.uk} | EU ${r.eu} | JP/CM ${r.cm} cm`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setAudience('women');
    setMode('foot-cm');
    setFootCm('24.5');
    setSourceSystem('us');
    setSelectedIndex(5);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(
            [
              ['women', "Adult Women"],
              ['men', "Adult Men"],
              ['children', "Children"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleAudienceChange(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                audience === id
                  ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                  : 'text-[#29202A]/70 dark:text-[#FAF7F2]/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          <button
            type="button"
            onClick={() => setMode('foot-cm')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'foot-cm' ? 'bg-white dark:bg-[#241A29] shadow-2xs' : 'text-[#29202A]/65 dark:text-[#FAF7F2]/65'
            }`}
          >
            By Foot Length (cm)
          </button>
          <button
            type="button"
            onClick={() => setMode('size')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'size' ? 'bg-white dark:bg-[#241A29] shadow-2xs' : 'text-[#29202A]/65 dark:text-[#FAF7F2]/65'
            }`}
          >
            By Known Size
          </button>
        </div>
      </div>

      {mode === 'foot-cm' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div>
            <label htmlFor="shoe-cm-input" className="block text-sm font-semibold mb-1.5">
              Heel-to-Toe Foot Length (cm)
            </label>
            <input
              id="shoe-cm-input"
              type="number"
              step="0.1"
              value={footCm}
              onChange={(e) => setFootCm(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
            />
          </div>
          <p className="text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65 pb-2">
            Equivalent in inches:{' '}
            <strong className="font-mono tabular-nums">
              {Number.isFinite(parseFloat(footCm)) ? `${(parseFloat(footCm) / 2.54).toFixed(2)} in` : '—'}
            </strong>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="shoe-sys" className="block text-sm font-semibold mb-1.5">
              Source System
            </label>
            <select
              id="shoe-sys"
              value={sourceSystem}
              onChange={(e) => setSourceSystem(e.target.value as System)}
              className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
            >
              <option value="us">US Shoe Size</option>
              <option value="uk">UK Shoe Size</option>
              <option value="eu">EU Shoe Size</option>
              <option value="jp">JP / Mondopoint (cm)</option>
            </select>
          </div>
          <div>
            <label htmlFor="shoe-val" className="block text-sm font-semibold mb-1.5">
              Select Size
            </label>
            <select
              id="shoe-val"
              value={Math.min(selectedIndex, chart.length - 1)}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
              className="w-full h-11 px-3.5 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
            >
              {chart.map((row, idx) => (
                <option key={`${audience}-s-${row.cm}`} value={idx}>
                  {sourceSystem.toUpperCase()} {row[sourceSystem]} ({row.cm.toFixed(1)} cm)
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {activeRow.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {activeRow.error}
        </div>
      ) : activeRow.row && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Approximate International Shoe Sizes
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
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

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              ['US', activeRow.row.us],
              ['UK', activeRow.row.uk],
              ['EU', activeRow.row.eu],
              ['JP', activeRow.row.jp],
              ['Foot Length', `${activeRow.row.cm.toFixed(1)} cm`],
            ].map(([label, val]) => (
              <div
                key={label}
                className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-center"
              >
                <p className="text-[11px] font-semibold text-[#29202A]/55 dark:text-[#FAF7F2]/55">{label}</p>
                <p className="font-mono tabular-nums text-lg font-bold mt-0.5">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Foot Length (cm)</th>
              <th className="py-2.5 px-3 font-semibold">US</th>
              <th className="py-2.5 px-3 font-semibold">UK</th>
              <th className="py-2.5 px-3 font-semibold">EU</th>
              <th className="py-2.5 px-3 font-semibold">JP / Mondopoint</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8 font-mono tabular-nums">
            {chart.map((row) => {
              const highlight = activeRow.row?.cm === row.cm;
              return (
                <tr key={`${audience}-sh-${row.cm}`} className={highlight ? 'bg-[#35152D]/8 dark:bg-[#C6A15B]/15 font-semibold' : ''}>
                  <td className="py-2 px-3">{row.cm.toFixed(1)} cm</td>
                  <td className="py-2 px-3">{row.us}</td>
                  <td className="py-2 px-3">{row.uk}</td>
                  <td className="py-2 px-3">{row.eu}</td>
                  <td className="py-2 px-3">{row.jp}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Footwear Fit Notice:</strong> Shoe lasts, toe-box widths, and brand grading differ across athletic, leather, and designer footwear. Always measure both feet and allow 0.5 cm clearance for athletic or pointed silhouettes.
        </p>
      </div>
    </div>
  );
}
