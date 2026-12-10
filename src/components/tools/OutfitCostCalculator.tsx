import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { copyToClipboard, downloadTextFile, escapeCsvField } from '../../utils/storage';

interface CostItem {
  id: string;
  name: string;
  group: 'Clothing' | 'Footwear' | 'Accessories' | 'Tailoring';
  planned: number;
  actual: number;
}

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'INR', symbol: '₹' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
];

const INITIAL_ITEMS: CostItem[] = [
  { id: 'oc1', name: 'Midnight Plum Wool Blazer', group: 'Clothing', planned: 180, actual: 165 },
  { id: 'oc2', name: 'Champagne Silk Camisole', group: 'Clothing', planned: 70, actual: 62 },
  { id: 'oc3', name: 'Tailored Wide Trousers', group: 'Clothing', planned: 110, actual: 118 },
  { id: 'oc4', name: 'Leather Slingback Heels', group: 'Footwear', planned: 130, actual: 120 },
  { id: 'oc5', name: 'Sculptural Gold Earrings & Clutch', group: 'Accessories', planned: 85, actual: 75 },
];

export function OutfitCostCalculator() {
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [items, setItems] = useState<CostItem[]>(INITIAL_ITEMS);
  const [expectedWears, setExpectedWears] = useState('12');
  const [newName, setNewName] = useState('');
  const [newGroup, setNewGroup] = useState<CostItem['group']>('Clothing');
  const [newPlanned, setNewPlanned] = useState('');
  const [newActual, setNewActual] = useState('');
  const [copied, setCopied] = useState(false);

  const totals = useMemo(() => {
    const planned = items.reduce((sum, i) => sum + (Number.isFinite(i.planned) ? i.planned : 0), 0);
    const actual = items.reduce((sum, i) => sum + (Number.isFinite(i.actual) ? i.actual : 0), 0);
    const variance = planned - actual;
    const wears = Math.max(1, parseInt(expectedWears, 10) || 1);
    const costPerWear = actual / wears;
    const byGroup = (['Clothing', 'Footwear', 'Accessories', 'Tailoring'] as const).map((g) => ({
      group: g,
      total: items.filter((i) => i.group === g).reduce((s, i) => s + i.actual, 0),
    }));
    return { planned, actual, variance, costPerWear, wears, byGroup };
  }, [items, expectedWears]);

  const fmt = (n: number) => `${currency.symbol}${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const p = Math.max(0, parseFloat(newPlanned) || 0);
    const a = Math.max(0, parseFloat(newActual) || 0);
    setItems((prev) => [...prev, { id: `${Date.now()}`, name: newName.trim(), group: newGroup, planned: p, actual: a }]);
    setNewName('');
    setNewPlanned('');
    setNewActual('');
  };

  const handleCopy = async () => {
    const summary = `Outfit Cost Summary (${currency.code}): Planned ${fmt(totals.planned)} | Actual ${fmt(totals.actual)} | Variance ${totals.variance >= 0 ? 'Under by ' : 'Over by '}${fmt(Math.abs(totals.variance))} | Cost per wear (${totals.wears}x): ${fmt(totals.costPerWear)}`;
    await copyToClipboard(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleExportCsv = () => {
    const header = ['Item', 'Category', `Planned (${currency.code})`, `Actual (${currency.code})`, 'Variance'];
    const rows = items.map((i) =>
      [i.name, i.group, i.planned.toFixed(2), i.actual.toFixed(2), (i.planned - i.actual).toFixed(2)]
        .map(escapeCsvField)
        .join(',')
    );
    downloadTextFile('outfit-cost-breakdown.csv', [header.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <label htmlFor="oc-curr" className="text-xs font-semibold">Currency:</label>
          <select
            id="oc-curr"
            value={currency.code}
            onChange={(e) => setCurrency(CURRENCIES.find((c) => c.code === e.target.value) || CURRENCIES[0])}
            className="h-9 px-3 rounded-lg text-xs font-semibold bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="oc-wears" className="text-xs font-semibold">Est. Wears:</label>
          <input
            id="oc-wears"
            type="number"
            min="1"
            value={expectedWears}
            onChange={(e) => setExpectedWears(e.target.value)}
            className="w-20 h-9 px-2.5 rounded-lg font-mono text-xs bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          />
        </div>
      </div>

      {/* Add Line Item */}
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Item name (e.g., Silk Scarf, Loafers)"
          className="sm:col-span-4 h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        />
        <select
          value={newGroup}
          onChange={(e) => setNewGroup(e.target.value as CostItem['group'])}
          aria-label="Item group"
          className="sm:col-span-2 h-10 px-2.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        >
          <option>Clothing</option>
          <option>Footwear</option>
          <option>Accessories</option>
          <option>Tailoring</option>
        </select>
        <input
          type="number"
          min="0"
          step="0.01"
          value={newPlanned}
          onChange={(e) => setNewPlanned(e.target.value)}
          placeholder="Planned"
          className="sm:col-span-2 h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          value={newActual}
          onChange={(e) => setNewActual(e.target.value)}
          placeholder="Actual"
          className="sm:col-span-2 h-10 px-3 rounded-xl font-mono text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        />
        <button
          type="submit"
          className="sm:col-span-2 inline-flex items-center justify-center gap-1 h-10 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Planned Total</p>
          <p className="text-xl font-extrabold font-mono tabular-nums mt-0.5">{fmt(totals.planned)}</p>
        </div>
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Actual Total</p>
          <p className="text-xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#C6A15B] mt-0.5">{fmt(totals.actual)}</p>
        </div>
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
            {totals.variance >= 0 ? 'Under Budget' : 'Over Budget'}
          </p>
          <p className={`text-xl font-extrabold font-mono tabular-nums mt-0.5 ${totals.variance >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {totals.variance >= 0 ? '+' : '-'}{fmt(Math.abs(totals.variance))}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10">
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Cost Per Wear ({totals.wears}x)</p>
          <p className="text-xl font-extrabold font-mono tabular-nums text-[#C98591] mt-0.5">{fmt(totals.costPerWear)}</p>
        </div>
      </div>

      {/* Editable Table */}
      <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Item</th>
              <th className="py-2.5 px-3 font-semibold">Group</th>
              <th className="py-2.5 px-3 font-semibold">Planned</th>
              <th className="py-2.5 px-3 font-semibold">Actual</th>
              <th className="py-2.5 px-3 font-semibold">Diff</th>
              <th className="py-2.5 px-3 text-right font-semibold">Remove</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8">
            {items.map((item) => {
              const diff = item.planned - item.actual;
              return (
                <tr key={item.id}>
                  <td className="py-2 px-3 font-medium">{item.name}</td>
                  <td className="py-2 px-3 text-xs text-[#C98591] dark:text-[#C6A15B] font-semibold">{item.group}</td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.planned}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) => (x.id === item.id ? { ...x, planned: Math.max(0, parseFloat(e.target.value) || 0) } : x))
                        )
                      }
                      className="w-24 px-2 py-1 rounded-lg font-mono tabular-nums text-xs bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.actual}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) => (x.id === item.id ? { ...x, actual: Math.max(0, parseFloat(e.target.value) || 0) } : x))
                        )
                      }
                      className="w-24 px-2 py-1 rounded-lg font-mono tabular-nums text-xs bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12"
                    />
                  </td>
                  <td className={`py-2 px-3 font-mono tabular-nums text-xs font-semibold ${diff >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {diff >= 0 ? '+' : '-'}{fmt(Math.abs(diff))}
                  </td>
                  <td className="py-2 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                      aria-label={`Remove ${item.name}`}
                      className="p-1.5 text-red-600 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied Summary' : 'Copy Summary'}
        </button>
        <button type="button" onClick={handleExportCsv} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
        <button type="button" onClick={() => setItems(INITIAL_ITEMS)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Example
        </button>
      </div>
    </div>
  );
}
