import { useState, useMemo } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

interface UnitDef {
  id: string;
  label: string;
  symbol: string;
  toMeters: number;
}

const LENGTH_UNITS: UnitDef[] = [
  { id: 'mm', label: 'Millimeters', symbol: 'mm', toMeters: 0.001 },
  { id: 'cm', label: 'Centimeters', symbol: 'cm', toMeters: 0.01 },
  { id: 'm', label: 'Meters', symbol: 'm', toMeters: 1 },
  { id: 'km', label: 'Kilometers', symbol: 'km', toMeters: 1000 },
  { id: 'in', label: 'Inches', symbol: 'in', toMeters: 0.0254 },
  { id: 'ft', label: 'Feet', symbol: 'ft', toMeters: 0.3048 },
  { id: 'yd', label: 'Yards', symbol: 'yd', toMeters: 0.9144 },
  { id: 'mi', label: 'Miles', symbol: 'mi', toMeters: 1609.344 },
  { id: 'nmi', label: 'Nautical miles', symbol: 'nmi', toMeters: 1852 },
];

function formatSmart(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e9 || abs < 1e-6) return val.toExponential(6).replace(/\.?0+e/, 'e');
  return Number(val.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 8 });
}

export function LengthConverter() {
  const [value, setValue] = useState('10');
  const [fromId, setFromId] = useState('m');
  const [toId, setToId] = useState('ft');

  const calc = useMemo(() => {
    const num = Number(value);
    if (value.trim() === '') return { error: null, converted: null, all: [] };
    if (Number.isNaN(num)) return { error: 'Please enter a valid number.', converted: null, all: [] };
    if (num < 0) return { error: 'Length cannot be negative.', converted: null, all: [] };

    const from = LENGTH_UNITS.find((u) => u.id === fromId)!;
    const to = LENGTH_UNITS.find((u) => u.id === toId)!;
    const meters = num * from.toMeters;
    const converted = meters / to.toMeters;

    const all = LENGTH_UNITS.map((unit) => ({
      ...unit,
      value: meters / unit.toMeters,
    }));

    return { error: null, converted, from, to, all };
  }, [value, fromId, toId]);

  function handleSwap() {
    setFromId(toId);
    setToId(fromId);
  }

  function handleReset() {
    setValue('');
    setFromId('m');
    setToId('ft');
  }

  const copyText =
    calc.converted !== null && calc.from && calc.to
      ? `${value} ${calc.from.symbol} = ${formatSmart(calc.converted)} ${calc.to.symbol}`
      : '';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-4">
          <label htmlFor="len-value" className={labelClassName}>
            Value
          </label>
          <input
            id="len-value"
            type="number"
            min="0"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div className="md:col-span-3">
          <label htmlFor="len-from" className={labelClassName}>
            From unit
          </label>
          <select
            id="len-from"
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className={inputClassName}
          >
            {LENGTH_UNITS.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label} ({unit.symbol})
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap units"
            className="w-full md:w-11 h-11 rounded-xl bg-[#101c38] hover:bg-blue-600/25 border border-blue-500/35 text-blue-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>
        <div className="md:col-span-3">
          <label htmlFor="len-to" className={labelClassName}>
            To unit
          </label>
          <select
            id="len-to"
            value={toId}
            onChange={(e) => setToId(e.target.value)}
            className={inputClassName}
          >
            {LENGTH_UNITS.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label} ({unit.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      <ValidationMessage message={calc.error} />

      {calc.converted !== null && calc.from && calc.to && (
        <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8 tabular-nums">
          <p className="text-xs font-medium text-blue-400 mb-2">Converted length</p>
          <p className="text-3xl sm:text-5xl font-bold text-white font-mono break-all">
            {formatSmart(calc.converted)}{' '}
            <span className="text-xl sm:text-2xl font-medium text-slate-400">
              {calc.to.symbol}
            </span>
          </p>
          <p className="mt-3 text-sm text-slate-400 font-mono">
            {value} {calc.from.label.toLowerCase()} = {formatSmart(calc.converted)}{' '}
            {calc.to.label.toLowerCase()}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={copyText} label="Copy Conversion" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>

      {calc.converted !== null && calc.from && calc.to && (
        <div className="pt-6 border-t border-slate-800/80">
          <h3 className="text-sm font-semibold text-white mb-4">All unit equivalents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 tabular-nums">
            {calc.all.map((unit) => (
              <div
                key={unit.id}
                className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 ${
                  unit.id === toId
                    ? 'bg-blue-600/10 border-blue-500/45'
                    : 'bg-[#070c1b] border-slate-800/80'
                }`}
              >
                <span className="text-xs text-slate-400">{unit.label}</span>
                <span className="font-mono text-sm font-medium text-slate-100 truncate">
                  {formatSmart(unit.value)} {unit.symbol}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
