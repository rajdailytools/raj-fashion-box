import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import { DRESS_SIZE_CHART } from '../../utils/sizingCharts';
import { copyToClipboard } from '../../utils/storage';

type Unit = 'cm' | 'in';
type RegionKey = 'us' | 'uk' | 'eu' | 'au' | 'it' | 'intl';

export function DressSizeCalculator() {
  const [unit, setUnit] = useState<Unit>('cm');
  const [region, setRegion] = useState<RegionKey>('us');
  const [bust, setBust] = useState('90');
  const [waist, setWaist] = useState('72');
  const [hips, setHips] = useState('98');
  const [copied, setCopied] = useState(false);

  const toggleUnit = (next: Unit) => {
    if (next === unit) return;
    const factor = next === 'in' ? 1 / 2.54 : 2.54;
    const conv = (v: string) => {
      const n = parseFloat(v);
      return Number.isFinite(n) && n > 0 ? (n * factor).toFixed(1) : v;
    };
    setBust(conv(bust));
    setWaist(conv(waist));
    setHips(conv(hips));
    setUnit(next);
  };

  const calculation = useMemo(() => {
    const bRaw = parseFloat(bust);
    const wRaw = parseFloat(waist);
    const hRaw = parseFloat(hips);

    if (!Number.isFinite(bRaw) || !Number.isFinite(wRaw) || !Number.isFinite(hRaw)) {
      return { error: 'Enter numeric values for bust, waist, and hip measurements.' };
    }
    const mult = unit === 'in' ? 2.54 : 1;
    const bCm = bRaw * mult;
    const wCm = wRaw * mult;
    const hCm = hRaw * mult;

    if (bCm < 65 || bCm > 150 || wCm < 48 || wCm > 135 || hCm < 72 || hCm > 160) {
      return { error: 'Measurements appear outside the standard reference chart range (Bust 65–150 cm, Waist 48–135 cm, Hips 72–160 cm).' };
    }

    const matchIndex = (val: number, key: 'bustCm' | 'waistCm' | 'hipCm') => {
      let bestIdx = 0;
      let bestDist = Infinity;
      DRESS_SIZE_CHART.forEach((row, idx) => {
        const mid = (row[key][0] + row[key][1]) / 2;
        const dist = Math.abs(val - mid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    const bustIdx = matchIndex(bCm, 'bustCm');
    const waistIdx = matchIndex(wCm, 'waistCm');
    const hipIdx = matchIndex(hCm, 'hipCm');

    // Weighted average favoring largest key fit area for structured dresses
    const avgIdx = Math.round((bustIdx + waistIdx + hipIdx) / 3);
    const maxIdx = Math.max(bustIdx, waistIdx, hipIdx);
    const minIdx = Math.min(bustIdx, waistIdx, hipIdx);

    return {
      error: null,
      primary: DRESS_SIZE_CHART[avgIdx],
      fittedRow: DRESS_SIZE_CHART[maxIdx],
      betweenSizes: maxIdx - minIdx >= 2,
      breakdown: {
        bust: DRESS_SIZE_CHART[bustIdx],
        waist: DRESS_SIZE_CHART[waistIdx],
        hips: DRESS_SIZE_CHART[hipIdx],
      },
      cmValues: { bCm, wCm, hCm },
    };
  }, [bust, waist, hips, unit]);

  const regionLabelMap: Record<RegionKey, string> = {
    us: 'US',
    uk: 'UK',
    eu: 'EU',
    au: 'AU',
    it: 'IT',
    intl: 'Intl',
  };

  const handleCopy = async () => {
    if (!calculation.primary) return;
    const p = calculation.primary;
    const text = `Approximate Dress Size: US ${p.us} | UK ${p.uk} | EU ${p.eu} | IT ${p.it} | AU ${p.au} | Intl ${p.intl}`;
    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleReset = () => {
    setUnit('cm');
    setRegion('us');
    setBust('90');
    setWaist('72');
    setHips('98');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(['cm', 'in'] as Unit[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => toggleUnit(u)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                unit === u
                  ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                  : 'text-[#29202A]/70 dark:text-[#FAF7F2]/70'
              }`}
            >
              {u === 'cm' ? 'Centimetres (cm)' : 'Inches (in)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="dress-region" className="text-xs font-semibold text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            Primary System:
          </label>
          <select
            id="dress-region"
            value={region}
            onChange={(e) => setRegion(e.target.value as RegionKey)}
            className="h-9 px-3 rounded-lg text-xs font-semibold bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            <option value="us">US Sizing</option>
            <option value="uk">UK Sizing</option>
            <option value="eu">EU Sizing</option>
            <option value="it">Italian (IT)</option>
            <option value="au">Australian (AU)</option>
            <option value="intl">International (XS–3XL)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="dress-bust" className="block text-sm font-semibold mb-1.5">
            Bust ({unit})
          </label>
          <input
            id="dress-bust"
            type="number"
            step="0.1"
            value={bust}
            onChange={(e) => setBust(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>
        <div>
          <label htmlFor="dress-waist" className="block text-sm font-semibold mb-1.5">
            Natural Waist ({unit})
          </label>
          <input
            id="dress-waist"
            type="number"
            step="0.1"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>
        <div>
          <label htmlFor="dress-hips" className="block text-sm font-semibold mb-1.5">
            Full Hips ({unit})
          </label>
          <input
            id="dress-hips"
            type="number"
            step="0.1"
            value={hips}
            onChange={(e) => setHips(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>
      </div>

      {calculation.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {calculation.error}
        </div>
      ) : calculation.primary && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Estimated Approximate Size ({regionLabelMap[region]})
              </p>
              <p className="text-3xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#FAF7F2] mt-1">
                {region === 'intl' ? calculation.primary.intl : `${regionLabelMap[region]} ${calculation.primary[region]}`}
              </p>
              {calculation.betweenSizes && calculation.fittedRow && (
                <p className="text-xs text-[#29202A]/75 dark:text-[#FAF7F2]/75 mt-1">
                  Your measurements span multiple sizes. For non-stretch structured fabrics, consider{' '}
                  <strong className="font-mono">{regionLabelMap[region]} {calculation.fittedRow[region]}</strong> and tailoring minor ease.
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Sizes'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {(
              [
                ['US', calculation.primary.us],
                ['UK', calculation.primary.uk],
                ['EU', calculation.primary.eu],
                ['IT', calculation.primary.it],
                ['AU', calculation.primary.au],
                ['Intl', calculation.primary.intl],
              ] as const
            ).map(([label, val]) => (
              <div
                key={label}
                className="p-3 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-center"
              >
                <p className="text-[11px] font-semibold text-[#29202A]/55 dark:text-[#FAF7F2]/55">{label}</p>
                <p className="font-mono tabular-nums text-base font-bold mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          {calculation.breakdown && (
            <div className="text-xs text-[#29202A]/75 dark:text-[#FAF7F2]/75 flex flex-wrap gap-x-5 gap-y-1.5 pt-2 border-t border-[#29202A]/10 dark:border-white/10">
              <span>Bust match: <strong className="font-mono">{regionLabelMap[region]} {calculation.breakdown.bust[region]}</strong></span>
              <span>Waist match: <strong className="font-mono">{regionLabelMap[region]} {calculation.breakdown.waist[region]}</strong></span>
              <span>Hip match: <strong className="font-mono">{regionLabelMap[region]} {calculation.breakdown.hips[region]}</strong></span>
            </div>
          )}
        </div>
      )}

      {/* Reference Table */}
      <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Intl</th>
              <th className="py-2.5 px-3 font-semibold">US</th>
              <th className="py-2.5 px-3 font-semibold">UK / AU</th>
              <th className="py-2.5 px-3 font-semibold">EU</th>
              <th className="py-2.5 px-3 font-semibold">IT</th>
              <th className="py-2.5 px-3 font-semibold">Bust (cm)</th>
              <th className="py-2.5 px-3 font-semibold">Waist (cm)</th>
              <th className="py-2.5 px-3 font-semibold">Hips (cm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8 font-mono tabular-nums">
            {DRESS_SIZE_CHART.map((row) => {
              const isMatch = calculation.primary?.intl === row.intl;
              return (
                <tr
                  key={row.intl}
                  className={isMatch ? 'bg-[#35152D]/8 dark:bg-[#C6A15B]/15 font-semibold' : ''}
                >
                  <td className="py-2 px-3">{row.intl}</td>
                  <td className="py-2 px-3">{row.us}</td>
                  <td className="py-2 px-3">{row.uk}</td>
                  <td className="py-2 px-3">{row.eu}</td>
                  <td className="py-2 px-3">{row.it}</td>
                  <td className="py-2 px-3">{row.bustCm[0]}–{row.bustCm[1]}</td>
                  <td className="py-2 px-3">{row.waistCm[0]}–{row.waistCm[1]}</td>
                  <td className="py-2 px-3">{row.hipCm[0]}–{row.hipCm[1]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Brand Sizing Notice:</strong> Dress sizes are approximate reference estimates. Individual luxury houses and retailers differ significantly due to fabric stretch, tailoring ease, and regional vanity sizing.
        </p>
      </div>
    </div>
  );
}
