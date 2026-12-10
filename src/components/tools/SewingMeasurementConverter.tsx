import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../../utils/storage';

type SewingUnit = 'in' | 'cm' | 'mm' | 'yd' | 'm' | 'ft';

const TO_METERS: Record<SewingUnit, number> = {
  in: 0.0254,
  cm: 0.01,
  mm: 0.001,
  yd: 0.9144,
  m: 1,
  ft: 0.3048,
};

const UNIT_LABELS: Record<SewingUnit, string> = {
  in: 'Inches (in)',
  cm: 'Centimetres (cm)',
  mm: 'Millimetres (mm)',
  yd: 'Yards (yd)',
  m: 'Metres (m)',
  ft: 'Feet (ft)',
};

const QUICK_PRESETS = [
  { label: '5/8" Standard Seam', val: '0.625', unit: 'in' as SewingUnit },
  { label: '1.5 cm Metric Seam', val: '1.5', unit: 'cm' as SewingUnit },
  { label: '45" Fabric Bolt', val: '45', unit: 'in' as SewingUnit },
  { label: '150 cm Fabric Bolt', val: '150', unit: 'cm' as SewingUnit },
  { label: '2.5 Yards Cut', val: '2.5', unit: 'yd' as SewingUnit },
];

function toNearestEighthInch(inches: number): string {
  const whole = Math.floor(inches);
  const eighths = Math.round((inches - whole) * 8);
  if (eighths === 0) return `${whole}"`;
  if (eighths === 8) return `${whole + 1}"`;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const d = gcd(eighths, 8);
  const frac = `${eighths / d}/${8 / d}`;
  return whole > 0 ? `${whole} ${frac}"` : `${frac}"`;
}

export function SewingMeasurementConverter() {
  const [value, setValue] = useState('0.625');
  const [unit, setUnit] = useState<SewingUnit>('in');
  const [precision, setPrecision] = useState(2);
  const [copiedUnit, setCopiedUnit] = useState<string | null>(null);

  const converted = useMemo(() => {
    const num = parseFloat(value);
    if (!Number.isFinite(num) || num < 0) {
      return { error: 'Enter a valid non-negative numeric measurement.', results: null };
    }
    const meters = num * TO_METERS[unit];
    const results = (Object.keys(TO_METERS) as SewingUnit[]).map((u) => {
      const val = meters / TO_METERS[u];
      return {
        unit: u,
        label: UNIT_LABELS[u],
        formatted: val.toFixed(precision),
        raw: val,
      };
    });
    const inchesVal = meters / TO_METERS.in;
    return { error: null, results, eighthFraction: toNearestEighthInch(inchesVal) };
  }, [value, unit, precision]);

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedUnit(id);
    setTimeout(() => setCopiedUnit(null), 1400);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sew-val" className="block text-xs font-semibold mb-1.5">Measurement Value</label>
          <input
            id="sew-val"
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
          />
        </div>
        <div>
          <label htmlFor="sew-unit" className="block text-xs font-semibold mb-1.5">Source Unit</label>
          <select
            id="sew-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as SewingUnit)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {(Object.keys(UNIT_LABELS) as SewingUnit[]).map((u) => (
              <option key={u} value={u}>{UNIT_LABELS[u]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sew-prec" className="block text-xs font-semibold mb-1.5">Decimal Precision</label>
          <select
            id="sew-prec"
            value={precision}
            onChange={(e) => setPrecision(Number(e.target.value))}
            className="w-full h-11 px-3.5 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {[1, 2, 3, 4].map((p) => (
              <option key={p} value={p}>{p} decimal{p > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#29202A]/60 dark:text-[#FAF7F2]/60">Presets:</span>
        {QUICK_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setValue(p.val);
              setUnit(p.unit);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setValue('0.625');
            setUnit('in');
            setPrecision(2);
          }}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 ml-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {converted.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {converted.error}
        </div>
      ) : converted.results && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#35152D]/[0.05] dark:bg-[#C6A15B]/[0.09] border border-[#35152D]/12 dark:border-[#C6A15B]/25 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Nearest Tailoring Fraction (1/8&quot; Ruler Mark)
              </p>
              <p className="text-xl font-extrabold font-mono tabular-nums mt-0.5">{converted.eighthFraction}</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(converted.eighthFraction || '', 'frac')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
            >
              {copiedUnit === 'frac' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedUnit === 'frac' ? 'Copied' : 'Copy Fraction'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {converted.results.map((item) => (
              <div
                key={item.unit}
                className="flex items-center justify-between p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10"
              >
                <div>
                  <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">{item.label}</p>
                  <p className="text-lg font-extrabold font-mono tabular-nums mt-0.5">
                    {item.formatted} <span className="text-xs font-normal">{item.unit}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(`${item.formatted} ${item.unit}`, item.unit)}
                  aria-label={`Copy ${item.label}`}
                  className="p-2 rounded-lg bg-white dark:bg-[#241A29] border border-[#29202A]/10 dark:border-white/10 hover:border-[#C6A15B] cursor-pointer"
                >
                  {copiedUnit === item.unit ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
