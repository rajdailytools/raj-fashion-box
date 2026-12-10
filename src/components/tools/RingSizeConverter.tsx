import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import { RING_SIZE_CHART } from '../../utils/sizingCharts';
import { copyToClipboard } from '../../utils/storage';

type InputMode = 'diameter' | 'circumference' | 'known';
type Region = 'us' | 'uk' | 'euIso' | 'jp' | 'inSize';

export function RingSizeConverter() {
  const [mode, setMode] = useState<InputMode>('diameter');
  const [diameterMm, setDiameterMm] = useState('17.3');
  const [circumferenceMm, setCircumferenceMm] = useState('54.4');
  const [region, setRegion] = useState<Region>('us');
  const [selectedIndex, setSelectedIndex] = useState(8);
  const [copied, setCopied] = useState(false);

  const match = useMemo(() => {
    if (mode === 'known') {
      return { error: null, row: RING_SIZE_CHART[selectedIndex] };
    }
    if (mode === 'diameter') {
      const val = parseFloat(diameterMm);
      if (!Number.isFinite(val) || val < 13.5 || val > 23.0) {
        return { error: 'Enter an inside ring diameter between 13.5 mm and 23.0 mm.', row: null };
      }
      let best = RING_SIZE_CHART[0];
      let minDist = Infinity;
      for (const r of RING_SIZE_CHART) {
        const d = Math.abs(r.diameterMm - val);
        if (d < minDist) {
          minDist = d;
          best = r;
        }
      }
      return { error: null, row: best };
    }
    const circ = parseFloat(circumferenceMm);
    if (!Number.isFinite(circ) || circ < 42 || circ > 72) {
      return { error: 'Enter an inner circumference between 42.0 mm and 72.0 mm.', row: null };
    }
    let best = RING_SIZE_CHART[0];
    let minDist = Infinity;
    for (const r of RING_SIZE_CHART) {
      const d = Math.abs(r.circumferenceMm - circ);
      if (d < minDist) {
        minDist = d;
        best = r;
      }
    }
    return { error: null, row: best };
  }, [mode, diameterMm, circumferenceMm, selectedIndex]);

  const handleCopy = async () => {
    if (!match.row) return;
    const r = match.row;
    await copyToClipboard(`Ring Size: US ${r.us} | UK/AU ${r.uk} | EU/ISO ${r.euIso} | JP ${r.jp} | IN ${r.inSize} (${r.diameterMm} mm diameter)`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setMode('diameter');
    setDiameterMm('17.3');
    setCircumferenceMm('54.4');
    setRegion('us');
    setSelectedIndex(8);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(
            [
              ['diameter', 'Inner Diameter (mm)'],
              ['circumference', 'Circumference (mm)'],
              ['known', 'Known Ring Size'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mode === id
                  ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                  : 'text-[#29202A]/70 dark:text-[#FAF7F2]/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {mode === 'diameter' && (
        <div className="max-w-sm">
          <label htmlFor="ring-dia" className="block text-sm font-semibold mb-1.5">
            Inside Ring Diameter (mm)
          </label>
          <input
            id="ring-dia"
            type="number"
            step="0.1"
            value={diameterMm}
            onChange={(e) => setDiameterMm(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
          <p className="mt-1.5 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
            Calculated circumference (π × d):{' '}
            <strong className="font-mono">
              {Number.isFinite(parseFloat(diameterMm)) ? `${(parseFloat(diameterMm) * Math.PI).toFixed(1)} mm` : '—'}
            </strong>
          </p>
        </div>
      )}

      {mode === 'circumference' && (
        <div className="max-w-sm">
          <label htmlFor="ring-circ" className="block text-sm font-semibold mb-1.5">
            Inner Circumference / Finger Length (mm)
          </label>
          <input
            id="ring-circ"
            type="number"
            step="0.1"
            value={circumferenceMm}
            onChange={(e) => setCircumferenceMm(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
          <p className="mt-1.5 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
            Calculated inside diameter (C ÷ π):{' '}
            <strong className="font-mono">
              {Number.isFinite(parseFloat(circumferenceMm)) ? `${(parseFloat(circumferenceMm) / Math.PI).toFixed(2)} mm` : '—'}
            </strong>
          </p>
        </div>
      )}

      {mode === 'known' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ring-reg" className="block text-sm font-semibold mb-1.5">
              Known Regional Chart
            </label>
            <select
              id="ring-reg"
              value={region}
              onChange={(e) => setRegion(e.target.value as Region)}
              className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
            >
              <option value="us">US / Canada</option>
              <option value="uk">UK / Australia</option>
              <option value="euIso">EU / ISO 8653</option>
              <option value="jp">Japan / China</option>
              <option value="inSize">India</option>
            </select>
          </div>
          <div>
            <label htmlFor="ring-sz" className="block text-sm font-semibold mb-1.5">
              Select Size
            </label>
            <select
              id="ring-sz"
              value={selectedIndex}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
              className="w-full h-11 px-3.5 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
            >
              {RING_SIZE_CHART.map((r, i) => (
                <option key={r.us} value={i}>
                  {r[region]} ({r.diameterMm} mm dia / {r.circumferenceMm} mm circ)
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {match.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {match.error}
        </div>
      ) : match.row && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Nearest Approximate International Ring Sizes
              </p>
              <p className="text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65 mt-0.5 font-mono">
                Diameter {match.row.diameterMm} mm · Circumference {match.row.circumferenceMm} mm
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              ['US / CA', match.row.us],
              ['UK / AU', match.row.uk],
              ['EU / ISO', match.row.euIso],
              ['Japan', match.row.jp],
              ['India', match.row.inSize],
            ].map(([label, val]) => (
              <div key={label} className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-center">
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
              <th className="py-2.5 px-3 font-semibold">Diameter (mm)</th>
              <th className="py-2.5 px-3 font-semibold">Circum. (mm)</th>
              <th className="py-2.5 px-3 font-semibold">US / CA</th>
              <th className="py-2.5 px-3 font-semibold">UK / AU</th>
              <th className="py-2.5 px-3 font-semibold">EU / ISO</th>
              <th className="py-2.5 px-3 font-semibold">JP / IN</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8 font-mono tabular-nums">
            {RING_SIZE_CHART.map((r) => (
              <tr key={r.us} className={match.row?.us === r.us ? 'bg-[#35152D]/8 dark:bg-[#C6A15B]/15 font-semibold' : ''}>
                <td className="py-2 px-3">{r.diameterMm.toFixed(1)}</td>
                <td className="py-2 px-3">{r.circumferenceMm.toFixed(1)}</td>
                <td className="py-2 px-3">{r.us}</td>
                <td className="py-2 px-3">{r.uk}</td>
                <td className="py-2 px-3">{r.euIso}</td>
                <td className="py-2 px-3">{r.jp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Measurement Limitations:</strong> Home tape and string measurements can easily drift by 1–2 mm. Wide bands (&gt;5 mm), prominent knuckles, and warm temperatures typically require sizing up half a size. Verify fine jewellery sizes with a jeweller’s ring mandrel.
        </p>
      </div>
    </div>
  );
}
