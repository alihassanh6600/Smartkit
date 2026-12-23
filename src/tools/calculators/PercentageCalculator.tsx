import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

type CalcMode = 'percent-of' | 'what-percent' | 'percent-change';

const modes: { id: CalcMode; label: string; description: string }[] = [
  { id: 'percent-of', label: 'X% of Y', description: 'Find a percentage share of a total value.' },
  { id: 'what-percent', label: 'X is what % of Y', description: 'Express one value as a percentage of another.' },
  { id: 'percent-change', label: '% Change', description: 'Calculate increase or decrease from an initial value to a new value.' },
];

function formatNumber(val: number): string {
  if (!Number.isFinite(val)) return '—';
  return Number(val.toFixed(6)).toLocaleString('en-US', { maximumFractionDigits: 6 });
}

export function PercentageCalculator() {
  const [mode, setMode] = useState<CalcMode>('percent-of');
  const [valueA, setValueA] = useState('15');
  const [valueB, setValueB] = useState('240');

  const result = useMemo(() => {
    const a = Number(valueA);
    const b = Number(valueB);

    if (valueA.trim() === '' || valueB.trim() === '') {
      return { error: null, display: null, detail: null, copyValue: '' };
    }
    if (Number.isNaN(a) || Number.isNaN(b)) {
      return { error: 'Please enter valid numeric values.', display: null, detail: null, copyValue: '' };
    }

    if (mode === 'percent-of') {
      const answer = (a / 100) * b;
      const formatted = formatNumber(answer);
      return {
        error: null,
        display: formatted,
        detail: `${formatNumber(a)}% × ${formatNumber(b)} = (${formatNumber(a)} ÷ 100) × ${formatNumber(b)} = ${formatted}`,
        copyValue: formatted,
      };
    }

    if (mode === 'what-percent') {
      if (b === 0) {
        return { error: 'The denominator (total value) cannot be zero.', display: null, detail: null, copyValue: '' };
      }
      const answer = (a / b) * 100;
      const formatted = `${formatNumber(answer)}%`;
      return {
        error: null,
        display: formatted,
        detail: `(${formatNumber(a)} ÷ ${formatNumber(b)}) × 100 = ${formatted}`,
        copyValue: formatted,
      };
    }

    if (a === 0) {
      return { error: 'Initial value cannot be zero when calculating percentage change.', display: null, detail: null, copyValue: '' };
    }
    const diff = b - a;
    const pct = (diff / Math.abs(a)) * 100;
    const direction = diff > 0 ? 'increase' : diff < 0 ? 'decrease' : 'no change';
    const prefix = pct > 0 ? '+' : '';
    const formatted = `${prefix}${formatNumber(pct)}%`;
    return {
      error: null,
      display: formatted,
      detail: `Difference of ${prefix}${formatNumber(diff)} (${direction}) from ${formatNumber(a)} to ${formatNumber(b)}`,
      copyValue: `${formatted} (${direction})`,
    };
  }, [mode, valueA, valueB]);

  function handleReset() {
    setMode('percent-of');
    setValueA('');
    setValueB('');
  }

  const activeMeta = modes.find((m) => m.id === mode)!;

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Percentage calculation modes"
        className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#070c1b] border border-slate-800/90 w-fit"
      >
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === item.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-400">{activeMeta.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pct-a" className={labelClassName}>
            {mode === 'percent-of'
              ? 'Percentage (%)'
              : mode === 'what-percent'
              ? 'Part value (X)'
              : 'Initial value (From)'}
          </label>
          <input
            id="pct-a"
            type="number"
            step="any"
            value={valueA}
            onChange={(e) => setValueA(e.target.value)}
            placeholder="Enter number"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="pct-b" className={labelClassName}>
            {mode === 'percent-of'
              ? 'Total value (Y)'
              : mode === 'what-percent'
              ? 'Whole value (Y)'
              : 'New value (To)'}
          </label>
          <input
            id="pct-b"
            type="number"
            step="any"
            value={valueB}
            onChange={(e) => setValueB(e.target.value)}
            placeholder="Enter number"
            className={inputClassName}
          />
        </div>
      </div>

      <ValidationMessage message={result.error} />

      {result.display && (
        <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8">
          <p className="text-xs font-medium text-blue-400 mb-2">Result</p>
          <p className="text-4xl sm:text-5xl font-bold text-white font-mono tabular-nums break-all">
            {result.display}
          </p>
          {result.detail && (
            <p className="mt-3 text-sm text-slate-400 font-mono tabular-nums">
              {result.detail}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={result.copyValue} label="Copy Result" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
