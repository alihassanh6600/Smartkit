import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

type GstMode = 'exclusive' | 'inclusive';
const PRESET_RATES = [5, 10, 12, 15, 18, 20, 28];

function formatMoney(val: number): string {
  return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function GstCalculator() {
  const [mode, setMode] = useState<GstMode>('exclusive');
  const [amount, setAmount] = useState('1000');
  const [rate, setRate] = useState('18');

  const calc = useMemo(() => {
    const numAmount = Number(amount);
    const numRate = Number(rate);

    if (amount.trim() === '' || rate.trim() === '') {
      return { error: null, data: null };
    }
    if (Number.isNaN(numAmount) || numAmount < 0) {
      return { error: 'Enter a valid non-negative amount.', data: null };
    }
    if (Number.isNaN(numRate) || numRate < 0 || numRate > 100) {
      return { error: 'Tax rate must be between 0% and 100%.', data: null };
    }

    let net = 0;
    let tax = 0;
    let gross = 0;

    if (mode === 'exclusive') {
      net = numAmount;
      tax = (numAmount * numRate) / 100;
      gross = net + tax;
    } else {
      gross = numAmount;
      net = numAmount / (1 + numRate / 100);
      tax = gross - net;
    }

    return {
      error: null,
      data: {
        net,
        tax,
        halfTax: tax / 2,
        gross,
        rate: numRate,
      },
    };
  }, [mode, amount, rate]);

  const copySummary = calc.data
    ? `Tax (${calc.data.rate}% ${mode}): Net = ${formatMoney(calc.data.net)} | Total Tax = ${formatMoney(calc.data.tax)} (Optional 50/50 split: ${formatMoney(calc.data.halfTax)} + ${formatMoney(calc.data.halfTax)}) | Gross Total = ${formatMoney(calc.data.gross)}`
    : '';

  function handleReset() {
    setMode('exclusive');
    setAmount('');
    setRate('18');
  }

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="GST calculation mode"
        className="flex gap-1.5 p-1 rounded-xl bg-[#070c1b] border border-slate-800/90 w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'exclusive'}
          onClick={() => setMode('exclusive')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'exclusive' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Add GST (Exclusive)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'inclusive'}
          onClick={() => setMode('inclusive')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'inclusive' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Remove GST (Inclusive)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="gst-amount" className={labelClassName}>
            {mode === 'exclusive' ? 'Net amount (before tax)' : 'Gross amount (tax included)'}
          </label>
          <input
            id="gst-amount"
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="gst-rate" className={labelClassName}>
            GST / VAT rate (%)
          </label>
          <input
            id="gst-rate"
            type="number"
            min="0"
            max="100"
            step="any"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputClassName}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Quick tax rate presets</p>
        <div className="flex flex-wrap gap-2">
          {PRESET_RATES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setRate(String(preset))}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                Number(rate) === preset
                  ? 'bg-blue-600/20 border-blue-500/60 text-blue-300'
                  : 'bg-[#070c1b] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
              }`}
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      <ValidationMessage message={calc.error} />

      {calc.data && (
        <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8 tabular-nums">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-slate-800/80">
            <div>
              <p className="text-xs text-slate-400 mb-1">Net amount</p>
              <p className="text-2xl font-semibold text-white font-mono">
                {formatMoney(calc.data.net)}
              </p>
            </div>
            <div>
              <p className="text-xs text-blue-400 mb-1">Total GST ({calc.data.rate}%)</p>
              <p className="text-2xl font-semibold text-blue-400 font-mono">
                {formatMoney(calc.data.tax)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Gross total</p>
              <p className="text-2xl sm:text-3xl font-bold text-white font-mono">
                {formatMoney(calc.data.gross)}
              </p>
            </div>
          </div>

          <div className="pt-5">
            <p className="text-[11px] font-medium text-slate-500 mb-3">
              Optional equal 50/50 tax split (e.g. central/state components such as CGST/SGST where applicable)
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-400">Half split A ({(calc.data.rate / 2).toFixed(2).replace(/\.00$/, '')}%)</p>
                <p className="mt-1 font-mono font-medium text-slate-200">
                  {formatMoney(calc.data.halfTax)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Half split B ({(calc.data.rate / 2).toFixed(2).replace(/\.00$/, '')}%)</p>
                <p className="mt-1 font-mono font-medium text-slate-200">
                  {formatMoney(calc.data.halfTax)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={copySummary} label="Copy Breakdown" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
