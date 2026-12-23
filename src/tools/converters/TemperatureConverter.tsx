import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

type TempUnit = 'C' | 'F' | 'K';

const PRESETS: { label: string; value: string; unit: TempUnit }[] = [
  { label: 'Absolute Zero', value: '0', unit: 'K' },
  { label: 'Water Freezes', value: '0', unit: 'C' },
  { label: 'Room Temp', value: '22', unit: 'C' },
  { label: 'Body Temp', value: '98.6', unit: 'F' },
  { label: 'Water Boils', value: '100', unit: 'C' },
];

function fmt(v: number): string {
  return Number(v.toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 });
}

export function TemperatureConverter() {
  const [value, setValue] = useState('25');
  const [unit, setUnit] = useState<TempUnit>('C');

  const calc = useMemo(() => {
    const num = Number(value);
    if (value.trim() === '' || value === '-') return { error: null, data: null };
    if (Number.isNaN(num)) return { error: 'Please enter a valid temperature number.', data: null };

    let c = 0;
    if (unit === 'C') c = num;
    else if (unit === 'F') c = ((num - 32) * 5) / 9;
    else c = num - 273.15;

    if (c < -273.15 - 1e-6) {
      return {
        error: 'Temperature cannot be below absolute zero (−273.15 °C / −459.67 °F / 0 K).',
        data: null,
      };
    }

    const f = (c * 9) / 5 + 32;
    const k = c + 273.15;

    return {
      error: null,
      data: { c, f, k },
    };
  }, [value, unit]);

  const copySummary = calc.data
    ? `${fmt(calc.data.c)} °C = ${fmt(calc.data.f)} °F = ${fmt(calc.data.k)} K`
    : '';

  function handleReset() {
    setValue('');
    setUnit('C');
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="temp-value" className={labelClassName}>
            Temperature value
          </label>
          <input
            id="temp-value"
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="temp-unit" className={labelClassName}>
            Input scale
          </label>
          <select
            id="temp-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as TempUnit)}
            className={inputClassName}
          >
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
            <option value="K">Kelvin (K)</option>
          </select>
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Common reference points</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setValue(preset.value);
                setUnit(preset.unit);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#070c1b] border border-slate-800 text-slate-300 hover:border-blue-500/50 hover:text-white transition-colors cursor-pointer"
            >
              {preset.label} ({preset.value} {preset.unit === 'K' ? 'K' : `°${preset.unit}`})
            </button>
          ))}
        </div>
      </div>

      <ValidationMessage message={calc.error} />

      {calc.data && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
          <div
            className={`rounded-2xl border p-6 ${
              unit === 'C'
                ? 'bg-blue-600/10 border-blue-500/45'
                : 'bg-[#070c1b] border-slate-800/90'
            }`}
          >
            <p className="text-xs font-medium text-slate-400 mb-2">Celsius</p>
            <p className="text-3xl sm:text-4xl font-bold text-white font-mono">
              {fmt(calc.data.c)} <span className="text-xl text-slate-400">°C</span>
            </p>
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              unit === 'F'
                ? 'bg-blue-600/10 border-blue-500/45'
                : 'bg-[#070c1b] border-slate-800/90'
            }`}
          >
            <p className="text-xs font-medium text-slate-400 mb-2">Fahrenheit</p>
            <p className="text-3xl sm:text-4xl font-bold text-white font-mono">
              {fmt(calc.data.f)} <span className="text-xl text-slate-400">°F</span>
            </p>
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              unit === 'K'
                ? 'bg-blue-600/10 border-blue-500/45'
                : 'bg-[#070c1b] border-slate-800/90'
            }`}
          >
            <p className="text-xs font-medium text-slate-400 mb-2">Kelvin</p>
            <p className="text-3xl sm:text-4xl font-bold text-white font-mono">
              {fmt(calc.data.k)} <span className="text-xl text-slate-400">K</span>
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl bg-[#070c1b] border border-slate-800/80 px-5 py-4 text-xs font-mono text-slate-400 flex flex-wrap gap-x-6 gap-y-2">
        <span>°F = (°C × 9/5) + 32</span>
        <span>°C = (°F − 32) × 5/9</span>
        <span>K = °C + 273.15</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={copySummary} label="Copy All Scales" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
