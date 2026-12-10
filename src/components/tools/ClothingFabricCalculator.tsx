import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../../utils/storage';

type GarmentType = 'dress' | 'shirt' | 'trousers' | 'skirt' | 'blazer' | 'tote';

const GARMENT_DEFAULTS: Record<GarmentType, { label: string; lengthCm: string; widthCm: string; extraCm: string; extraLabel: string }> = {
  dress: { label: 'Dress (Midi / Fitted or A-Line)', lengthCm: '115', widthCm: '100', extraCm: '45', extraLabel: 'Sleeve / Facing Allowance (cm)' },
  shirt: { label: 'Button-Down Shirt / Blouse', lengthCm: '68', widthCm: '98', extraCm: '62', extraLabel: 'Sleeve Length (cm)' },
  trousers: { label: 'Tailored Trousers', lengthCm: '104', widthCm: '102', extraCm: '20', extraLabel: 'Waistband & Pockets (cm)' },
  skirt: { label: 'Midi / A-Line Skirt', lengthCm: '75', widthCm: '100', extraCm: '15', extraLabel: 'Waistband & Hem (cm)' },
  blazer: { label: 'Structured Blazer / Coat', lengthCm: '78', widthCm: '104', extraCm: '65', extraLabel: 'Sleeves, Lapels & Facings (cm)' },
  tote: { label: 'Structured Fabric Tote Bag', lengthCm: '40', widthCm: '36', extraCm: '65', extraLabel: 'Straps & Lining Allowance (cm)' },
};

export function ClothingFabricCalculator() {
  const [garment, setGarment] = useState<GarmentType>('dress');
  const [lengthCm, setLengthCm] = useState(GARMENT_DEFAULTS.dress.lengthCm);
  const [circumferenceCm, setCircumferenceCm] = useState(GARMENT_DEFAULTS.dress.widthCm);
  const [extraCm, setExtraCm] = useState(GARMENT_DEFAULTS.dress.extraCm);
  const [fabricWidthCm, setFabricWidthCm] = useState('150');
  const [seamAllowanceCm, setSeamAllowanceCm] = useState('1.5');
  const [directionalPrint, setDirectionalPrint] = useState(false);
  const [wastagePct, setWastagePct] = useState('10');
  const [copied, setCopied] = useState(false);

  const handleGarmentChange = (next: GarmentType) => {
    setGarment(next);
    setLengthCm(GARMENT_DEFAULTS[next].lengthCm);
    setCircumferenceCm(GARMENT_DEFAULTS[next].widthCm);
    setExtraCm(GARMENT_DEFAULTS[next].extraCm);
  };

  const estimate = useMemo(() => {
    const len = parseFloat(lengthCm);
    const circ = parseFloat(circumferenceCm);
    const extra = parseFloat(extraCm) || 0;
    const width = parseFloat(fabricWidthCm);
    const seam = parseFloat(seamAllowanceCm);
    const waste = parseFloat(wastagePct);

    if (!Number.isFinite(len) || !Number.isFinite(circ) || !Number.isFinite(width) || len <= 0 || circ <= 0 || width < 60) {
      return { error: 'Enter valid positive garment dimensions and a fabric width of at least 60 cm.', data: null };
    }

    const hemBuffer = garment === 'tote' ? 4 : 8;
    const usableWidth = width - 4; // selvage allowance
    const easedCirc = circ + (garment === 'blazer' ? 18 : garment === 'dress' || garment === 'skirt' ? 14 : 10) + seam * 4;
    const panelLengthsNeeded = garment === 'trousers' ? (easedCirc > usableWidth ? 2 : 1.5) : Math.max(1, Math.ceil(easedCirc / usableWidth));

    const bodyCm = panelLengthsNeeded * (len + hemBuffer + seam * 2);
    const extraFactor = garment === 'blazer' ? 1.25 : garment === 'shirt' ? 1 : 0.75;
    const rawTotalCm = bodyCm + extra * extraFactor;

    const totalMultiplier = 1 + (Math.max(0, waste) / 100) + (directionalPrint ? 0.15 : 0);
    const finalCm = rawTotalCm * totalMultiplier;
    const metres = finalCm / 100;
    const yards = metres / 0.9144;
    // Practical retail cut rounded up to nearest 0.1 m and 0.25 yd
    const buyMetres = Math.ceil(metres * 10) / 10;
    const buyYards = Math.ceil(yards * 4) / 4;

    return {
      error: null,
      data: {
        metres,
        yards,
        buyMetres,
        buyYards,
        panelLengthsNeeded,
        totalMultiplier,
      },
    };
  }, [garment, lengthCm, circumferenceCm, extraCm, fabricWidthCm, seamAllowanceCm, directionalPrint, wastagePct]);

  const handleCopy = async () => {
    if (!estimate.data) return;
    const d = estimate.data;
    await copyToClipboard(`Fabric Estimate (${GARMENT_DEFAULTS[garment].label}, ${fabricWidthCm} cm width): ~${d.buyMetres.toFixed(1)} metres (${d.buyYards.toFixed(2)} yards)`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    handleGarmentChange('dress');
    setFabricWidthCm('150');
    setSeamAllowanceCm('1.5');
    setDirectionalPrint(false);
    setWastagePct('10');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="fab-type" className="block text-xs font-semibold mb-1.5">Garment Type</label>
          <select id="fab-type" value={garment} onChange={(e) => handleGarmentChange(e.target.value as GarmentType)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            {(Object.keys(GARMENT_DEFAULTS) as GarmentType[]).map((k) => (
              <option key={k} value={k}>{GARMENT_DEFAULTS[k].label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fab-len" className="block text-xs font-semibold mb-1.5">Finished Garment Length (cm)</label>
          <input id="fab-len" type="number" step="1" value={lengthCm} onChange={(e) => setLengthCm(e.target.value)} className="w-full h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="fab-circ" className="block text-xs font-semibold mb-1.5">Widest Body Circumference / Width (cm)</label>
          <input id="fab-circ" type="number" step="1" value={circumferenceCm} onChange={(e) => setCircumferenceCm(e.target.value)} className="w-full h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="fab-extra" className="block text-xs font-semibold mb-1.5">{GARMENT_DEFAULTS[garment].extraLabel}</label>
          <input id="fab-extra" type="number" step="1" value={extraCm} onChange={(e) => setExtraCm(e.target.value)} className="w-full h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="fab-width" className="block text-xs font-semibold mb-1.5">Fabric Bolt Width</label>
          <select id="fab-width" value={fabricWidthCm} onChange={(e) => setFabricWidthCm(e.target.value)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            <option value="90">90 cm (36&quot; Narrow)</option>
            <option value="115">115 cm (45&quot; Standard Cotton/Silk)</option>
            <option value="140">140 cm (54&quot; Suiting / Linen)</option>
            <option value="150">150 cm (60&quot; Wide Dress/Wool)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="fab-seam" className="block text-xs font-semibold mb-1.5">Seam (cm)</label>
            <input id="fab-seam" type="number" step="0.1" min="0.5" max="4" value={seamAllowanceCm} onChange={(e) => setSeamAllowanceCm(e.target.value)} className="w-full h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
          </div>
          <div>
            <label htmlFor="fab-waste" className="block text-xs font-semibold mb-1.5">Wastage (%)</label>
            <input id="fab-waste" type="number" step="1" min="0" max="40" value={wastagePct} onChange={(e) => setWastagePct(e.target.value)} className="w-full h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
          </div>
        </div>
      </div>

      <label className="inline-flex items-center gap-2.5 text-sm cursor-pointer select-none">
        <input
          type="checkbox"
          checked={directionalPrint}
          onChange={(e) => setDirectionalPrint(e.target.checked)}
          className="w-4 h-4 accent-[#35152D]"
        />
        <span>Add +15% buffer for nap (velvet/corduroy), plaid matching, or one-way print</span>
      </label>

      {estimate.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {estimate.error}
        </div>
      ) : estimate.data && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Estimated Fabric Requirement (Rounded Up for Retail Cutting)
              </p>
              <div className="flex flex-wrap items-baseline gap-4 mt-1">
                <p className="text-3xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#FAF7F2]">
                  {estimate.data.buyMetres.toFixed(1)} m
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#C6A15B]">
                  {estimate.data.buyYards.toFixed(2)} yd
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Estimate'}
              </button>
              <button type="button" onClick={handleReset} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <p className="text-xs text-[#29202A]/75 dark:text-[#FAF7F2]/75 leading-relaxed pt-2 border-t border-[#29202A]/10 dark:border-white/10">
            <strong>Assumptions Used:</strong> Usable width excludes 4 cm selvages; body panels estimated at{' '}
            <span className="font-mono font-semibold">{estimate.data.panelLengthsNeeded}</span> length(s) with hem, seam allowance ({seamAllowanceCm} cm), wastage ({wastagePct}%), and {directionalPrint ? '15% directional/nap matching' : 'no directional print offset'}. Exact raw calculation: <span className="font-mono">{estimate.data.metres.toFixed(2)} m / {estimate.data.yards.toFixed(2)} yd</span>.
          </p>
        </div>
      )}

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Tailoring Disclaimer:</strong> This calculator delivers general planning estimates—not professional patternmaking specifications. Full skirts, bias cuts, wide pleats, linings, and fabric shrinkage require consulting your exact pattern envelope before purchasing fabric.
        </p>
      </div>
    </div>
  );
}
