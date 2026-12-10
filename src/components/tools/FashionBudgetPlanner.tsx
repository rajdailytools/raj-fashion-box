import React, { useMemo, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  downloadTextFile,
  escapeCsvField,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from '../../utils/storage';

interface BudgetCategoryRow {
  id: string;
  name: string;
  planned: number;
  actual: number;
}

interface StoredBudgetState {
  period: 'Monthly' | 'Seasonal';
  currencyCode: string;
  targetBudget: number;
  rows: BudgetCategoryRow[];
}

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'INR', symbol: '₹' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
];

const DEFAULT_STATE: StoredBudgetState = {
  period: 'Seasonal',
  currencyCode: 'USD',
  targetBudget: 650,
  rows: [
    { id: 'b1', name: 'Everyday Tops & Knitwear', planned: 150, actual: 115 },
    { id: 'b2', name: 'Trousers, Denim & Skirts', planned: 140, actual: 120 },
    { id: 'b3', name: 'Outerwear & Blazers', planned: 180, actual: 165 },
    { id: 'b4', name: 'Footwear', planned: 100, actual: 0 },
    { id: 'b5', name: 'Accessories & Jewellery', planned: 50, actual: 38 },
    { id: 'b6', name: 'Tailoring & Garment Care', planned: 30, actual: 22 },
  ],
};

export function FashionBudgetPlanner() {
  const [state, setState] = useState<StoredBudgetState>(() =>
    readStorage<StoredBudgetState>(STORAGE_KEYS.BUDGET_PLAN, DEFAULT_STATE)
  );
  const [newCatName, setNewCatName] = useState('');

  const updateState = (next: StoredBudgetState) => {
    setState(next);
    writeStorage(STORAGE_KEYS.BUDGET_PLAN, next);
  };

  const currency = CURRENCIES.find((c) => c.code === state.currencyCode) || CURRENCIES[0];
  const fmt = (n: number) =>
    `${currency.symbol}${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const summary = useMemo(() => {
    const totalPlanned = state.rows.reduce((s, r) => s + r.planned, 0);
    const totalActual = state.rows.reduce((s, r) => s + r.actual, 0);
    const remaining = state.targetBudget - totalActual;
    const usedPct = state.targetBudget > 0 ? Math.min(100, (totalActual / state.targetBudget) * 100) : 0;
    return { totalPlanned, totalActual, remaining, usedPct };
  }, [state]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    updateState({
      ...state,
      rows: [...state.rows, { id: `${Date.now()}`, name: newCatName.trim(), planned: 0, actual: 0 }],
    });
    setNewCatName('');
  };

  const handleExportCsv = () => {
    const header = ['Category', `Planned (${currency.code})`, `Actual (${currency.code})`, 'Remaining'];
    const lines = state.rows.map((r) =>
      [r.name, r.planned.toFixed(2), r.actual.toFixed(2), (r.planned - r.actual).toFixed(2)]
        .map(escapeCsvField)
        .join(',')
    );
    lines.push(['TOTAL', summary.totalPlanned.toFixed(2), summary.totalActual.toFixed(2), summary.remaining.toFixed(2)].join(','));
    downloadTextFile(`rajfashionbox-${state.period.toLowerCase()}-budget.csv`, [header.join(','), ...lines].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="fb-period" className="block text-xs font-semibold mb-1.5">Budget Period</label>
          <select
            id="fb-period"
            value={state.period}
            onChange={(e) => updateState({ ...state, period: e.target.value as 'Monthly' | 'Seasonal' })}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            <option value="Monthly">Monthly Budget</option>
            <option value="Seasonal">Seasonal Budget (3 Months)</option>
          </select>
        </div>

        <div>
          <label htmlFor="fb-curr" className="block text-xs font-semibold mb-1.5">Currency</label>
          <select
            id="fb-curr"
            value={state.currencyCode}
            onChange={(e) => updateState({ ...state, currencyCode: e.target.value })}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fb-cap" className="block text-xs font-semibold mb-1.5">Total {state.period} Budget ({currency.symbol})</label>
          <input
            id="fb-cap"
            type="number"
            min="0"
            step="10"
            value={state.targetBudget}
            onChange={(e) => updateState({ ...state, targetBudget: Math.max(0, parseFloat(e.target.value) || 0) })}
            className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          />
        </div>
      </div>

      {/* KPI Metrics & Progress */}
      <div className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Target Cap</p>
            <p className="text-xl font-extrabold font-mono tabular-nums">{fmt(state.targetBudget)}</p>
          </div>
          <div>
            <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Category Planned</p>
            <p className="text-xl font-extrabold font-mono tabular-nums">{fmt(summary.totalPlanned)}</p>
          </div>
          <div>
            <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Actual Spent</p>
            <p className="text-xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#C6A15B]">{fmt(summary.totalActual)}</p>
          </div>
          <div>
            <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Remaining Budget</p>
            <p className={`text-xl font-extrabold font-mono tabular-nums ${summary.remaining >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {summary.remaining >= 0 ? fmt(summary.remaining) : `-${fmt(Math.abs(summary.remaining))}`}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span>Budget Utilization</span>
            <span className="font-mono tabular-nums">{summary.usedPct.toFixed(1)}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[#29202A]/10 dark:bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${summary.remaining < 0 ? 'bg-red-600' : 'bg-[#35152D] dark:bg-[#C6A15B]'}`}
              style={{ width: `${summary.usedPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Rows */}
      <div className="overflow-x-auto rounded-xl border border-[#29202A]/10 dark:border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Clothing Category</th>
              <th className="py-2.5 px-3 font-semibold">Planned</th>
              <th className="py-2.5 px-3 font-semibold">Actual</th>
              <th className="py-2.5 px-3 font-semibold">Share</th>
              <th className="py-2.5 px-3 text-right font-semibold">Remove</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#29202A]/8 dark:divide-white/8">
            {state.rows.map((row) => {
              const share = summary.totalActual > 0 ? (row.actual / summary.totalActual) * 100 : 0;
              return (
                <tr key={row.id}>
                  <td className="py-2 px-3 font-medium">{row.name}</td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={row.planned}
                      onChange={(e) =>
                        updateState({
                          ...state,
                          rows: state.rows.map((r) =>
                            r.id === row.id ? { ...r, planned: Math.max(0, parseFloat(e.target.value) || 0) } : r
                          ),
                        })
                      }
                      className="w-24 px-2 py-1 rounded-lg font-mono tabular-nums text-xs bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={row.actual}
                      onChange={(e) =>
                        updateState({
                          ...state,
                          rows: state.rows.map((r) =>
                            r.id === row.id ? { ...r, actual: Math.max(0, parseFloat(e.target.value) || 0) } : r
                          ),
                        })
                      }
                      className="w-24 px-2 py-1 rounded-lg font-mono tabular-nums text-xs bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/12 dark:border-white/12"
                    />
                  </td>
                  <td className="py-2 px-3 font-mono tabular-nums text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65">
                    {share.toFixed(0)}%
                  </td>
                  <td className="py-2 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => updateState({ ...state, rows: state.rows.filter((r) => r.id !== row.id) })}
                      aria-label={`Remove ${row.name}`}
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

      {/* Add Category + Export */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form onSubmit={handleAddCategory} className="flex gap-2 flex-1 max-w-md">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Add category (e.g., Activewear, Vintage)"
            className="flex-1 h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          />
          <button type="submit" className="inline-flex items-center gap-1 px-4 h-10 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </form>

        <div className="flex gap-2">
          <button type="button" onClick={handleExportCsv} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
            <Download className="w-3.5 h-3.5" />
            Export Budget CSV
          </button>
          <button type="button" onClick={() => updateState(DEFAULT_STATE)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
