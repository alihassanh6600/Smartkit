import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

type DiscountType = 'percent' | 'fixed';

function formatMoney(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState('120');
  const [discountType, setDiscountType] = useState<DiscountType>('percent');
  const [discountValue, setDiscountValue] = useState('25');
  const [extraDiscount, setExtraDiscount] = useState('0');
  const [taxRate, setTaxRate] = useState('0');

  const calc = useMemo(() => {
    const price = Number(originalPrice);
    const disc = Number(discountValue);
    const extra = Number(extraDiscount || 0);
    const tax = Number(taxRate || 0);

    if (originalPrice.trim() === '' || discountValue.trim() === '') {
      return { error: null, data: null };
    }
    if (Number.isNaN(price) || price < 0) {
      return { error: 'Original price must be a non-negative number.', data: null };
    }
    if (Number.isNaN(disc) || disc < 0) {
      return { error: 'Discount value must be a non-negative number.', data: null };
    }
    if (discountType === 'percent' && disc > 100) {
      return { error: 'Percentage discount cannot exceed 100%.', data: null };
    }
    if (discountType === 'fixed' && disc > price) {
      return { error: 'Fixed discount cannot exceed the original price.', data: null };
    }
    if (Number.isNaN(extra) || extra < 0 || extra > 100) {
      return { error: 'Extra stacked discount must be between 0% and 100%.', data: null };
    }
    if (Number.isNaN(tax) || tax < 0 || tax > 100) {
      return { error: 'Sales tax rate must be between 0% and 100%.', data: null };
    }

    const firstSavings = discountType === 'percent' ? (price * disc) / 100 : disc;
    const afterFirst = Math.max(0, price - firstSavings);
    const secondSavings = (afterFirst * extra) / 100;
    const discountedSubtotal = Math.max(0, afterFirst - secondSavings);
    const totalSavings = price - discountedSubtotal;
    const effectiveDiscountPct = price > 0 ? (totalSavings / price) * 100 : 0;
    const taxAmount = (discountedSubtotal * tax) / 100;
    const finalTotal = discountedSubtotal + taxAmount;

    return {
      error: null,
      data: {
        original: price,
        totalSavings,
        effectiveDiscountPct,
        discountedSubtotal,
        taxAmount,
        finalTotal,
      },
    };
  }, [originalPrice, discountType, discountValue, extraDiscount, taxRate]);

  const copySummary = calc.data
    ? `Original: ${formatMoney(calc.data.original)} | Saved: ${formatMoney(calc.data.totalSavings)} (${calc.data.effectiveDiscountPct.toFixed(1)}%) | Subtotal: ${formatMoney(calc.data.discountedSubtotal)} | Tax: ${formatMoney(calc.data.taxAmount)} | Final Total: ${formatMoney(calc.data.finalTotal)}`
    : '';

  function handleReset() {
    setOriginalPrice('');
    setDiscountType('percent');
    setDiscountValue('');
    setExtraDiscount('0');
    setTaxRate('0');
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="disc-price" className={labelClassName}>
            Original price
          </label>
          <input
            id="disc-price"
            type="number"
            min="0"
            step="any"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="disc-val" className="text-sm font-medium text-slate-200">
              Discount ({discountType === 'percent' ? '%' : 'amount'})
            </label>
            <div className="inline-flex rounded-lg bg-[#070c1b] border border-slate-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setDiscountType('percent')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  discountType === 'percent' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                %
              </button>
              <button
                type="button"
                onClick={() => setDiscountType('fixed')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  discountType === 'fixed' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Flat
              </button>
            </div>
          </div>
          <input
            id="disc-val"
            type="number"
            min="0"
            step="any"
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="disc-extra" className={labelClassName}>
            Extra stacked discount (%) <span className="text-slate-500 font-normal">Optional</span>
          </label>
          <input
            id="disc-extra"
            type="number"
            min="0"
            max="100"
            step="any"
            value={extraDiscount}
            onChange={(e) => setExtraDiscount(e.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="disc-tax" className={labelClassName}>
            Sales tax (%) <span className="text-slate-500 font-normal">Optional</span>
          </label>
          <input
            id="disc-tax"
            type="number"
            min="0"
            max="100"
            step="any"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className={inputClassName}
          />
        </div>
      </div>

      <ValidationMessage message={calc.error} />

      {calc.data && (
        <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8 tabular-nums">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end pb-6 border-b border-slate-800/80">
            <div>
              <p className="text-xs font-medium text-blue-400 mb-1.5">Final price to pay</p>
              <p className="text-4xl sm:text-5xl font-bold text-white font-mono">
                {formatMoney(calc.data.finalTotal)}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-xs font-medium text-emerald-400 mb-1">Total savings</p>
              <p className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">
                {formatMoney(calc.data.totalSavings)}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {calc.data.effectiveDiscountPct.toFixed(1)}% off original price
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 text-sm">
            <div>
              <p className="text-xs text-slate-400">Original price</p>
              <p className="mt-1 font-mono font-medium text-slate-200 line-through decoration-slate-500">
                {formatMoney(calc.data.original)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Discounted subtotal</p>
              <p className="mt-1 font-mono font-medium text-slate-200">
                {formatMoney(calc.data.discountedSubtotal)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Sales tax</p>
              <p className="mt-1 font-mono font-medium text-slate-200">
                {formatMoney(calc.data.taxAmount)}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={copySummary} label="Copy Summary" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
