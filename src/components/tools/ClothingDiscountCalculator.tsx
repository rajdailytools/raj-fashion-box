import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../../utils/storage';

const CURRENCIES = [
  { code: 'USD', symbol: '$', decimals: 2 },
  { code: 'EUR', symbol: '€', decimals: 2 },
  { code: 'GBP', symbol: '£', decimals: 2 },
  { code: 'INR', symbol: '₹', decimals: 2 },
  { code: 'CAD', symbol: 'C$', decimals: 2 },
  { code: 'AUD', symbol: 'A$', decimals: 2 },
  { code: 'JPY', symbol: '¥', decimals: 0 },
];

export function ClothingDiscountCalculator() {
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [originalPrice, setOriginalPrice] = useState('240');
  const [discountPct, setDiscountPct] = useState('30');
  const [extraPct, setExtraPct] = useState('15');
  const [taxPct, setTaxPct] = useState('0');
  const [quantity, setQuantity] = useState('1');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const price = parseFloat(originalPrice);
    const d1 = parseFloat(discountPct) || 0;
    const d2 = parseFloat(extraPct) || 0;
    const tax = parseFloat(taxPct) || 0;
    const qty = Math.max(1, parseInt(quantity, 10) || 1);

    if (!Number.isFinite(price) || price < 0) {
      return { error: 'Enter a valid non-negative original price.', data: null };
    }
    if (d1 < 0 || d1 > 100 || d2 < 0 || d2 > 100 || tax < 0 || tax > 50) {
      return { error: 'Discounts must be between 0% and 100%, and tax between 0% and 50%.', data: null };
    }

    const subtotalOriginal = price * qty;
    const afterFirst = subtotalOriginal * (1 - d1 / 100);
    const afterSecond = afterFirst * (1 - d2 / 100);
    const totalSavings = subtotalOriginal - afterSecond;
    const effectiveDiscount = subtotalOriginal > 0 ? (totalSavings / subtotalOriginal) * 100 : 0;
    const taxAmount = afterSecond * (tax / 100);
    const finalTotal = afterSecond + taxAmount;
    const finalUnit = finalTotal / qty;

    return {
      error: null,
      data: { subtotalOriginal, afterFirst, afterSecond, totalSavings, effectiveDiscount, taxAmount, finalTotal, finalUnit, qty },
    };
  }, [originalPrice, discountPct, extraPct, taxPct, quantity]);

  const fmt = (n: number) =>
    `${currency.symbol}${n.toLocaleString('en-US', {
      minimumFractionDigits: currency.decimals,
      maximumFractionDigits: currency.decimals,
    })}`;

  const handleCopy = async () => {
    if (!calc.data) return;
    const d = calc.data;
    await copyToClipboard(
      `Clothing Sale Total (${currency.code}): Original ${fmt(d.subtotalOriginal)} → Final ${fmt(d.finalTotal)} | Saved ${fmt(d.totalSavings)} (${d.effectiveDiscount.toFixed(1)}% effective off)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setCurrency(CURRENCIES[0]);
    setOriginalPrice('240');
    setDiscountPct('30');
    setExtraPct('15');
    setTaxPct('0');
    setQuantity('1');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="dc-curr" className="block text-xs font-semibold mb-1.5">Currency Display</label>
          <select
            id="dc-curr"
            value={currency.code}
            onChange={(e) => setCurrency(CURRENCIES.find((c) => c.code === e.target.value) || CURRENCIES[0])}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dc-price" className="block text-xs font-semibold mb-1.5">Original Price ({currency.symbol})</label>
          <input id="dc-price" type="number" step="0.01" min="0" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="dc-d1" className="block text-xs font-semibold mb-1.5">Primary Discount (%)</label>
          <input id="dc-d1" type="number" step="0.5" min="0" max="100" value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="dc-d2" className="block text-xs font-semibold mb-1.5">Additional Promo Discount (%)</label>
          <input id="dc-d2" type="number" step="0.5" min="0" max="100" value={extraPct} onChange={(e) => setExtraPct(e.target.value)} className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="dc-tax" className="block text-xs font-semibold mb-1.5">Sales Tax / VAT (Optional %)</label>
          <input id="dc-tax" type="number" step="0.1" min="0" max="50" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>

        <div>
          <label htmlFor="dc-qty" className="block text-xs font-semibold mb-1.5">Quantity</label>
          <input id="dc-qty" type="number" step="1" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full h-11 px-3.5 rounded-xl font-mono tabular-nums text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
        </div>
      </div>

      {calc.error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
          {calc.error}
        </div>
      ) : calc.data && (
        <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
                Final Checkout Price
              </p>
              <p className="text-3xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#FAF7F2] mt-1">
                {fmt(calc.data.finalTotal)}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Result'}
              </button>
              <button type="button" onClick={handleReset} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10">
              <p className="text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60">Total Savings</p>
              <p className="font-mono tabular-nums text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {fmt(calc.data.totalSavings)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10">
              <p className="text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60">Effective Discount</p>
              <p className="font-mono tabular-nums text-base font-bold text-[#C6A15B] mt-0.5">
                {calc.data.effectiveDiscount.toFixed(1)}%
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10">
              <p className="text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60">Sales Tax</p>
              <p className="font-mono tabular-nums text-base font-bold mt-0.5">
                {fmt(calc.data.taxAmount)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10">
              <p className="text-[11px] text-[#29202A]/60 dark:text-[#FAF7F2]/60">Per-Item Final</p>
              <p className="font-mono tabular-nums text-base font-bold mt-0.5">
                {fmt(calc.data.finalUnit)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
