import React, { useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import {
  KIDS_CLOTHING_CONVERSIONS,
  MENS_CLOTHING_CONVERSIONS,
  WOMENS_CLOTHING_CONVERSIONS,
} from '../../utils/sizingCharts';
import { copyToClipboard } from '../../utils/storage';

type Audience = 'women' | 'men' | 'children';
type SystemKey = 'us' | 'uk' | 'eu' | 'it' | 'jp' | 'au' | 'intl';

export function ClothingSizeConverter() {
  const [audience, setAudience] = useState<Audience>('women');
  const [sourceSystem, setSourceSystem] = useState<SystemKey>('us');
  const [selectedIndex, setSelectedIndex] = useState(3);
  const [copied, setCopied] = useState(false);

  const chart =
    audience === 'women'
      ? WOMENS_CLOTHING_CONVERSIONS
      : audience === 'men'
      ? MENS_CLOTHING_CONVERSIONS
      : KIDS_CLOTHING_CONVERSIONS;

  const safeIndex = Math.min(selectedIndex, chart.length - 1);
  const current = chart[safeIndex];

  const handleCopy = async () => {
    const text = `${audience.toUpperCase()} Size Conversion: US ${current.us} | UK ${current.uk} | EU ${current.eu} | IT ${current.it} | JP ${current.jp} | AU ${current.au} | Intl ${current.intl}`;
    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setAudience('women');
    setSourceSystem('us');
    setSelectedIndex(3);
  };

  return (
    <div className="space-y-6">
      {/* Audience Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          {(
            [
              ['women', "Women's"],
              ['men', "Men's"],
              ['children', "Children's"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAudience(id);
                setSelectedIndex(2);
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                audience === id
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

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cloth-source-sys" className="block text-sm font-semibold mb-1.5">
            Select Starting Sizing System
          </label>
          <select
            id="cloth-source-sys"
            value={sourceSystem}
            onChange={(e) => setSourceSystem(e.target.value as SystemKey)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            <option value="us">US Size</option>
            <option value="uk">UK Size</option>
            <option value="eu">EU (European)</option>
            <option value="it">IT (Italian)</option>
            <option value="jp">JP (Japanese)</option>
            <option value="au">AU (Australian)</option>
            <option value="intl">International (Letter / Age)</option>
          </select>
        </div>

        <div>
          <label htmlFor="cloth-source-size" className="block text-sm font-semibold mb-1.5">
            Select Your Size ({sourceSystem.toUpperCase()})
          </label>
          <select
            id="cloth-source-size"
            value={safeIndex}
            onChange={(e) => setSelectedIndex(Number(e.target.value))}
            className="w-full h-11 px-3.5 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {chart.map((row, idx) => (
              <option key={`${audience}-${row.intl}`} value={idx}>
                {sourceSystem.toUpperCase()} {row[sourceSystem]} ({row.chestOrBustCm})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Converted Result Cards */}
      <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Equivalent International Sizes ({audience === 'women' ? "Women's" : audience === 'men' ? "Men's" : "Children's"})
            </p>
            <p className="text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65 mt-0.5">
              Reference body guide: <span className="font-mono font-semibold">{current.chestOrBustCm}</span>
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

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {(
            [
              ['US', current.us],
              ['UK', current.uk],
              ['EU', current.eu],
              ['IT', current.it],
              ['JP', current.jp],
              ['AU', current.au],
              ['Intl', current.intl],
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
      </div>

      {/* Full Table */}
      <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Intl</th>
              <th className="py-2.5 px-3 font-semibold">US</th>
              <th className="py-2.5 px-3 font-semibold">UK</th>
              <th className="py-2.5 px-3 font-semibold">EU</th>
              <th className="py-2.5 px-3 font-semibold">IT</th>
              <th className="py-2.5 px-3 font-semibold">JP</th>
              <th className="py-2.5 px-3 font-semibold">AU</th>
              <th className="py-2.5 px-3 font-semibold">Reference</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8 font-mono tabular-nums">
            {chart.map((row, idx) => (
              <tr
                key={`${audience}-row-${row.intl}`}
                onClick={() => setSelectedIndex(idx)}
                className={`cursor-pointer transition-colors ${
                  idx === safeIndex
                    ? 'bg-[#35152D]/8 dark:bg-[#C6A15B]/15 font-semibold'
                    : 'hover:bg-[#FAF7F2]/60 dark:hover:bg-white/[0.03]'
                }`}
              >
                <td className="py-2 px-3">{row.intl}</td>
                <td className="py-2 px-3">{row.us}</td>
                <td className="py-2 px-3">{row.uk}</td>
                <td className="py-2 px-3">{row.eu}</td>
                <td className="py-2 px-3">{row.it}</td>
                <td className="py-2 px-3">{row.jp}</td>
                <td className="py-2 px-3">{row.au}</td>
                <td className="py-2 px-3 font-sans text-xs">{row.chestOrBustCm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Approximate Conversion Notice:</strong> International clothing conversions are standardized approximations. Always check brand garment measurements (chest, waist, hip, and length) before purchasing tailored pieces.
        </p>
      </div>
    </div>
  );
}
