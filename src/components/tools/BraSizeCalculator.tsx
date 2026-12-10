import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, Lock, RotateCcw } from 'lucide-react';
import { calculateBraSize } from '../../utils/sizingCharts';
import { copyToClipboard } from '../../utils/storage';

type Unit = 'in' | 'cm';
type Method = 'modern' | 'traditional';

export function BraSizeCalculator() {
  const [unit, setUnit] = useState<Unit>('in');
  const [method, setMethod] = useState<Method>('modern');
  const [underbust, setUnderbust] = useState('32');
  const [bust, setBust] = useState('36');
  const [copied, setCopied] = useState(false);

  const toggleUnit = (next: Unit) => {
    if (next === unit) return;
    const factor = next === 'cm' ? 2.54 : 1 / 2.54;
    const conv = (v: string) => {
      const n = parseFloat(v);
      return Number.isFinite(n) && n > 0 ? (n * factor).toFixed(1) : v;
    };
    setUnderbust(conv(underbust));
    setBust(conv(bust));
    setUnit(next);
  };

  const result = useMemo(() => {
    const uRaw = parseFloat(underbust);
    const bRaw = parseFloat(bust);
    if (!Number.isFinite(uRaw) || !Number.isFinite(bRaw)) {
      return { error: 'Enter numeric underbust and full bust measurements to estimate size.', data: null };
    }
    const uIn = unit === 'cm' ? uRaw / 2.54 : uRaw;
    const bIn = unit === 'cm' ? bRaw / 2.54 : bRaw;

    if (uIn < 24 || uIn > 50 || bIn < 26 || bIn > 62) {
      return { error: 'Measurements appear outside the standard reference range (Underbust 24–50 in / 61–127 cm).', data: null };
    }
    if (bIn < uIn) {
      return { error: 'Full bust measurement should be greater than or equal to the underbust band measurement.', data: null };
    }

    return {
      error: null,
      data: calculateBraSize(uIn, bIn, method),
    };
  }, [underbust, bust, unit, method]);

  const handleCopy = async () => {
    if (!result.data) return;
    const d = result.data;
    await copyToClipboard(`Estimated Bra Size (${method === 'modern' ? '+0 Modern' : '+4 Traditional'}): US ${d.us} | UK ${d.uk} | EU ${d.eu} | FR ${d.fr}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setUnit('in');
    setMethod('modern');
    setUnderbust('');
    setBust('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(['in', 'cm'] as Unit[]).map((u) => (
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
              {u === 'in' ? 'Inches (in)' : 'Centimetres (cm)'}
            </button>
          ))}
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-[#29202A]/70 dark:text-[#FAF7F2]/70">
          <Lock className="w-3.5 h-3.5 text-[#C6A15B]" />
          Private session only — measurements are never stored
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="bra-underbust" className="block text-sm font-semibold mb-1.5">
            Snug Underbust ({unit})
          </label>
          <input
            id="bra-underbust"
            type="number"
            step="0.1"
            value={underbust}
            onChange={(e) => setUnderbust(e.target.value)}
            placeholder={unit === 'in' ? 'e.g., 32' : 'e.g., 81'}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>

        <div>
          <label htmlFor="bra-bust" className="block text-sm font-semibold mb-1.5">
            Fullest Bust ({unit})
          </label>
          <input
            id="bra-bust"
            type="number"
            step="0.1"
            value={bust}
            onChange={(e) => setBust(e.target.value)}
            placeholder={unit === 'in' ? 'e.g., 36' : 'e.g., 91'}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>

        <div>
          <label htmlFor="bra-method" className="block text-sm font-semibold mb-1.5">
            Documented Sizing Method
          </label>
          <select
            id="bra-method"
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            <option value="modern">Modern Fit (+0 Band Method)</option>
            <option value="traditional">Traditional Retail (+4/+5 Method)</option>
          </select>
        </div>
      </div>

      {result.error ? (
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12 text-sm text-[#29202A]/75 dark:text-[#FAF7F2]/75">
          {result.error}
        </div>
      ) : result.data && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Estimated Starting Size ({method === 'modern' ? 'Modern +0 Method' : 'Traditional +4 Method'})
              </p>
              <p className="text-3xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#FAF7F2] mt-1">
                US {result.data.us}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              ['US Size', result.data.us],
              ['UK Size', result.data.uk],
              ['EU Size', result.data.eu],
              ['FR Size', result.data.fr],
            ].map(([label, val]) => (
              <div key={label} className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-center">
                <p className="text-[11px] font-semibold text-[#29202A]/55 dark:text-[#FAF7F2]/55">{label}</p>
                <p className="font-mono tabular-nums text-lg font-bold mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          <div className="text-xs text-[#29202A]/78 dark:text-[#FAF7F2]/78 space-y-1 pt-2 border-t border-[#29202A]/10 dark:border-white/10">
            <p>
              <strong>Calculation Summary:</strong> Rounded US band <span className="font-mono">{result.data.bandUs}</span> with a bust-to-band difference of <span className="font-mono">{result.data.cupDiffIn}&quot;</span>.
            </p>
            {result.data.sisterSizes.length > 0 && (
              <p>
                <strong>Equivalent US Sister Sizes:</strong>{' '}
                <span className="font-mono font-semibold">{result.data.sisterSizes.join(' · ')}</span>
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Fit &amp; Privacy Notice:</strong> Bra sizing differs widely by brand, cup construction, wire shape, and country. Use this calculation as an initial fitting-room reference. To protect your privacy, no measurements entered here are saved to browser storage.
        </p>
      </div>
    </div>
  );
}
