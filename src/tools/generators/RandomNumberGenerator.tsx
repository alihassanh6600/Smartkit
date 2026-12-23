import { useState, useCallback } from 'react';
import { Shuffle } from 'lucide-react';
import {
  CopyButton,
  DownloadButton,
  ResetButton,
  ValidationMessage,
  downloadTextFile,
  inputClassName,
  labelClassName,
} from '../../components/ToolActions';

function secureRandomFloat(): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] / (0xffffffff + 1);
}

function generateRandomValues(opts: {
  min: number;
  max: number;
  count: number;
  unique: boolean;
  sortAsc: boolean;
  decimals: number;
}): { error: string | null; values: string[] } {
  if (Number.isNaN(opts.min) || Number.isNaN(opts.max)) {
    return { error: 'Enter valid numeric minimum and maximum values.', values: [] };
  }
  if (opts.min > opts.max) {
    return { error: 'Minimum value must be less than or equal to maximum value.', values: [] };
  }
  if (!Number.isInteger(opts.count) || opts.count < 1 || opts.count > 1000) {
    return { error: 'Count must be an integer between 1 and 1,000.', values: [] };
  }
  if (opts.decimals < 0 || opts.decimals > 6) {
    return { error: 'Decimal places must be between 0 and 6.', values: [] };
  }

  const isInt = opts.decimals === 0;
  if (isInt && opts.unique) {
    const rangeSize = Math.floor(opts.max) - Math.ceil(opts.min) + 1;
    if (opts.count > rangeSize) {
      return {
        error: `Cannot draw ${opts.count} unique integers from a range of only ${rangeSize}. Increase the range or disable unique mode.`,
        values: [],
      };
    }
  }

  const results: number[] = [];
  const used = new Set<string>();

  if (!isInt && opts.unique) {
    const scale = 10 ** opts.decimals;
    const distinctCount = Math.floor((opts.max - opts.min) * scale + 1e-9) + 1;
    if (opts.count > distinctCount) {
      return {
        error: `Cannot draw ${opts.count} unique values at ${opts.decimals} decimal ${opts.decimals === 1 ? 'place' : 'places'} from this range. Increase the range, add decimal places, or disable unique mode.`,
        values: [],
      };
    }
    let attempts = 0;
    const maxAttempts = opts.count * 50 + 1000;
    while (results.length < opts.count && attempts < maxAttempts) {
      attempts += 1;
      const raw = secureRandomFloat() * (opts.max - opts.min) + opts.min;
      const val = Number(raw.toFixed(opts.decimals));
      const key = val.toFixed(opts.decimals);
      if (used.has(key)) continue;
      used.add(key);
      results.push(val);
    }
    if (results.length < opts.count) {
      return {
        error: `Could not generate ${opts.count} unique decimal values within this narrow range. Widen the range, add more decimal places, or disable unique mode.`,
        values: [],
      };
    }
  } else if (isInt) {
    const lo = Math.ceil(opts.min);
    const hi = Math.floor(opts.max);
    let attempts = 0;
    const maxAttempts = opts.count * 50 + 1000;
    while (results.length < opts.count && attempts < maxAttempts) {
      attempts += 1;
      const val = Math.floor(secureRandomFloat() * (hi - lo + 1)) + lo;
      const key = String(val);
      if (opts.unique && used.has(key)) continue;
      used.add(key);
      results.push(val);
    }
    if (results.length < opts.count) {
      return {
        error: `Could not generate ${opts.count} unique integers in this range. Increase the range or disable unique mode.`,
        values: [],
      };
    }
  } else {
    for (let i = 0; i < opts.count; i++) {
      const raw = secureRandomFloat() * (opts.max - opts.min) + opts.min;
      const val = Number(raw.toFixed(opts.decimals));
      results.push(val);
    }
  }

  if (opts.sortAsc) {
    results.sort((a, b) => a - b);
  }

  return {
    error: null,
    values: results.map((n) => (isInt ? String(n) : n.toFixed(opts.decimals))),
  };
}

export function RandomNumberGenerator() {
  const [min, setMin] = useState('1');
  const [max, setMax] = useState('100');
  const [count, setCount] = useState('5');
  const [decimals, setDecimals] = useState('0');
  const [unique, setUnique] = useState(true);
  const [sortAsc, setSortAsc] = useState(false);

  const [values, setValues] = useState<string[]>(() =>
    generateRandomValues({ min: 1, max: 100, count: 5, unique: true, sortAsc: false, decimals: 0 }).values
  );
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(() => {
    if (min.trim() === '' || max.trim() === '' || count.trim() === '') {
      setError('Enter valid numeric minimum, maximum, and count values.');
      return;
    }
    const out = generateRandomValues({
      min: Number(min),
      max: Number(max),
      count: Number(count),
      unique,
      sortAsc,
      decimals: Number(decimals),
    });
    setError(out.error);
    if (!out.error) {
      setValues(out.values);
    }
  }, [min, max, count, unique, sortAsc, decimals]);

  function handleReset() {
    setMin('1');
    setMax('100');
    setCount('5');
    setDecimals('0');
    setUnique(true);
    setSortAsc(false);
    setError(null);
    setValues([]);
  }

  const outputText = values.join(', ');

  return (
    <div className="space-y-7">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="rng-min" className={labelClassName}>
            Minimum
          </label>
          <input
            id="rng-min"
            type="number"
            step="any"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="rng-max" className={labelClassName}>
            Maximum
          </label>
          <input
            id="rng-max"
            type="number"
            step="any"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="rng-count" className={labelClassName}>
            How many
          </label>
          <input
            id="rng-count"
            type="number"
            min="1"
            max="1000"
            step="1"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="rng-decimals" className={labelClassName}>
            Decimal places
          </label>
          <select
            id="rng-decimals"
            value={decimals}
            onChange={(e) => setDecimals(e.target.value)}
            className={inputClassName}
          >
            <option value="0">Integers (0)</option>
            <option value="1">1 decimal</option>
            <option value="2">2 decimals</option>
            <option value="3">3 decimals</option>
            <option value="4">4 decimals</option>
            <option value="6">6 decimals</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={unique}
            onChange={(e) => setUnique(e.target.checked)}
            className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
          />
          <span>Unique values only (no duplicates)</span>
        </label>
        <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={sortAsc}
            onChange={(e) => setSortAsc(e.target.checked)}
            className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
          />
          <span>Sort lowest to highest</span>
        </label>
      </div>

      <ValidationMessage message={error} />

      <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8">
        <p className="text-xs font-medium text-blue-400 mb-4">
          {values.length === 0
            ? 'No numbers generated yet'
            : `Generated ${values.length} ${values.length === 1 ? 'number' : 'numbers'}`}
        </p>
        {values.length === 0 ? (
          <p className="text-sm text-slate-500">
            Click Generate Numbers to create a new set.
          </p>
        ) : values.length === 1 ? (
          <p className="text-5xl sm:text-6xl font-bold font-mono text-white tabular-nums">
            {values[0]}
          </p>
        ) : (
          <div className="flex flex-wrap gap-2.5 tabular-nums">
            {values.map((val, idx) => (
              <span
                key={`${val}-${idx}`}
                className="rounded-xl bg-[#0f1933] border border-slate-700/80 px-4 py-2 font-mono text-lg font-semibold text-white"
              >
                {val}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer electric-glow min-h-[42px]"
        >
          <Shuffle className="w-4 h-4" />
          <span>Generate Numbers</span>
        </button>
        <CopyButton text={outputText} label="Copy List" />
        <DownloadButton
          label="Download .txt"
          disabled={values.length === 0}
          onClick={() => downloadTextFile('smartkit-random-numbers.txt', values.join('\n'))}
        />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
