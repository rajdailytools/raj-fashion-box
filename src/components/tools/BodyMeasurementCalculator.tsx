import React, { useState } from 'react';
import { Download, Lock, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  downloadTextFile,
  escapeCsvField,
  readStorage,
  removeStorage,
  STORAGE_KEYS,
  writeStorage,
} from '../../utils/storage';

interface MeasurementRecord {
  id: string;
  label: string;
  date: string;
  // Stored internally in cm for lossless conversion
  bustCm?: number;
  waistCm?: number;
  hipCm?: number;
  shoulderCm?: number;
  sleeveCm?: number;
  inseamCm?: number;
  heightCm?: number;
}

type Unit = 'cm' | 'in';

export function BodyMeasurementCalculator() {
  const [unit, setUnit] = useState<Unit>('cm');
  const [records, setRecords] = useState<MeasurementRecord[]>(() =>
    readStorage<MeasurementRecord[]>(STORAGE_KEYS.MEASUREMENTS, [])
  );
  const [label, setLabel] = useState('Baseline Fit');
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hip, setHip] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [sleeve, setSleeve] = useState('');
  const [inseam, setInseam] = useState('');
  const [height, setHeight] = useState('');
  const [error, setError] = useState('');

  const toCm = (raw: string): number | undefined => {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const val = parseFloat(trimmed);
    if (!Number.isFinite(val) || val <= 0) return NaN;
    return unit === 'in' ? Number((val * 2.54).toFixed(2)) : Number(val.toFixed(2));
  };

  const fmt = (cmVal?: number) => {
    if (cmVal === undefined) return '—';
    return unit === 'in' ? `${(cmVal / 2.54).toFixed(1)} in` : `${cmVal.toFixed(1)} cm`;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = {
      bustCm: toCm(bust),
      waistCm: toCm(waist),
      hipCm: toCm(hip),
      shoulderCm: toCm(shoulder),
      sleeveCm: toCm(sleeve),
      inseamCm: toCm(inseam),
      heightCm: toCm(height),
    };

    const values = Object.values(parsed);
    if (values.some((v) => Number.isNaN(v))) {
      setError('All entered measurements must be positive numbers.');
      return;
    }
    if (values.every((v) => v === undefined)) {
      setError('Enter at least one body measurement before saving.');
      return;
    }

    const entry: MeasurementRecord = {
      id: `${Date.now()}`,
      label: label.trim() || 'Saved Measurements',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      ...parsed,
    };

    const next = [entry, ...records];
    setRecords(next);
    writeStorage(STORAGE_KEYS.MEASUREMENTS, next);
    setError('');
    setBust('');
    setWaist('');
    setHip('');
    setShoulder('');
    setSleeve('');
    setInseam('');
    setHeight('');
  };

  const handleDelete = (id: string) => {
    const next = records.filter((r) => r.id !== id);
    setRecords(next);
    writeStorage(STORAGE_KEYS.MEASUREMENTS, next);
  };

  const handleClearAll = () => {
    setRecords([]);
    removeStorage(STORAGE_KEYS.MEASUREMENTS);
  };

  const handleExportCsv = () => {
    if (records.length === 0) return;
    const headers = ['Date', 'Label', 'Bust (cm)', 'Waist (cm)', 'Hips (cm)', 'Shoulder (cm)', 'Sleeve (cm)', 'Inseam (cm)', 'Height (cm)'];
    const rows = records.map((r) =>
      [r.date, r.label, r.bustCm ?? '', r.waistCm ?? '', r.hipCm ?? '', r.shoulderCm ?? '', r.sleeveCm ?? '', r.inseamCm ?? '', r.heightCm ?? '']
        .map(escapeCsvField)
        .join(',')
    );
    downloadTextFile('rajfashionbox-body-measurements.csv', [headers.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  const handleResetForm = () => {
    setLabel('Baseline Fit');
    setBust('');
    setWaist('');
    setHip('');
    setShoulder('');
    setSleeve('');
    setInseam('');
    setHeight('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(['cm', 'in'] as Unit[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                unit === u
                  ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                  : 'text-[#29202A]/70 dark:text-[#FAF7F2]/70'
              }`}
            >
              Display in {u === 'cm' ? 'Centimetres (cm)' : 'Inches (in)'}
            </button>
          ))}
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-[#29202A]/70 dark:text-[#FAF7F2]/70">
          <Lock className="w-3.5 h-3.5 text-[#C6A15B]" />
          Saved locally on your device only
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="sm:col-span-2 lg:col-span-4">
            <label htmlFor="meas-label" className="block text-xs font-semibold mb-1">
              Profile / Entry Note
            </label>
            <input
              id="meas-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Spring Tailoring, Suit Fitting"
              className="w-full h-10 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
            />
          </div>

          {[
            { id: 'm-bust', label: `Bust / Chest (${unit})`, val: bust, set: setBust },
            { id: 'm-waist', label: `Waist (${unit})`, val: waist, set: setWaist },
            { id: 'm-hip', label: `Full Hips (${unit})`, val: hip, set: setHip },
            { id: 'm-shoulder', label: `Shoulder Width (${unit})`, val: shoulder, set: setShoulder },
            { id: 'm-sleeve', label: `Sleeve Length (${unit})`, val: sleeve, set: setSleeve },
            { id: 'm-inseam', label: `Inseam (${unit})`, val: inseam, set: setInseam },
            { id: 'm-height', label: `Height (${unit})`, val: height, set: setHeight },
          ].map((field) => (
            <div key={field.id}>
              <label htmlFor={field.id} className="block text-xs font-semibold mb-1">
                {field.label}
              </label>
              <input
                id={field.id}
                type="number"
                step="0.1"
                value={field.val}
                onChange={(e) => field.set(e.target.value)}
                placeholder="Optional"
                className="w-full h-10 px-3 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
              />
            </div>
          ))}
        </div>

        {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Save Measurement Entry
          </button>
          <button
            type="button"
            onClick={handleResetForm}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Fields
          </button>
          {records.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#C6A15B]/60 text-[#35152D] dark:text-[#C6A15B] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All Local Data
              </button>
            </>
          )}
        </div>
      </form>

      {/* Measurement History Table */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold">Saved Measurement History ({records.length})</h3>
        {records.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-dashed border-[#29202A]/20 dark:border-white/15 text-center text-sm text-[#29202A]/65 dark:text-[#FAF7F2]/65">
            No measurement logs saved yet. Enter your measurements above to start a private local history.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Date &amp; Label</th>
                  <th className="py-2.5 px-3 font-semibold">Bust/Chest</th>
                  <th className="py-2.5 px-3 font-semibold">Waist</th>
                  <th className="py-2.5 px-3 font-semibold">Hips</th>
                  <th className="py-2.5 px-3 font-semibold">Shoulder</th>
                  <th className="py-2.5 px-3 font-semibold">Sleeve</th>
                  <th className="py-2.5 px-3 font-semibold">Inseam</th>
                  <th className="py-2.5 px-3 font-semibold">Height</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8 font-mono tabular-nums">
                {records.map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-2.5 px-3 font-sans">
                      <p className="font-semibold text-[#29202A] dark:text-[#FAF7F2]">{rec.label}</p>
                      <p className="text-[11px] text-[#29202A]/55 dark:text-[#FAF7F2]/55">{rec.date}</p>
                    </td>
                    <td className="py-2.5 px-3">{fmt(rec.bustCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.waistCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.hipCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.shoulderCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.sleeveCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.inseamCm)}</td>
                    <td className="py-2.5 px-3">{fmt(rec.heightCm)}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(rec.id)}
                        aria-label={`Delete ${rec.label}`}
                        className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
