import { useState, useCallback, useMemo } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  CopyButton,
  DownloadButton,
  ResetButton,
  ValidationMessage,
  downloadTextFile,
} from '../../components/ToolActions';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/';
const AMBIGUOUS = new Set(['I', 'l', '1', 'O', '0']);

function secureRandomIndex(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let value: number;
  do {
    crypto.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);
  return value % max;
}

function securePick(pool: string): string {
  return pool[secureRandomIndex(pool.length)];
}

function buildPassword(opts: {
  length: number;
  useUpper: boolean;
  useLower: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
  excludeAmbiguous: boolean;
}): { password: string; poolSize: number; error: string | null } {
  const filterPool = (chars: string) =>
    opts.excludeAmbiguous
      ? chars
          .split('')
          .filter((c) => !AMBIGUOUS.has(c))
          .join('')
      : chars;

  const sets: string[] = [];
  if (opts.useUpper) sets.push(filterPool(UPPER));
  if (opts.useLower) sets.push(filterPool(LOWER));
  if (opts.useNumbers) sets.push(filterPool(NUMBERS));
  if (opts.useSymbols) sets.push(SYMBOLS);

  if (sets.length === 0) {
    return {
      password: '',
      poolSize: 0,
      error: 'Select at least one character type (uppercase, lowercase, numbers, or symbols).',
    };
  }

  const combinedPool = sets.join('');
  const chars: string[] = [];

  // Ensure at least one character from each selected set when length allows
  for (const set of sets) {
    if (chars.length < opts.length && set.length > 0) {
      chars.push(securePick(set));
    }
  }
  while (chars.length < opts.length) {
    chars.push(securePick(combinedPool));
  }

  // Fisher-Yates shuffle using unbiased crypto.getRandomValues
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return { password: chars.join(''), poolSize: combinedPool.length, error: null };
}

export function PasswordGenerator() {
  const [length, setLength] = useState(18);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);

  const [passwords, setPasswords] = useState<string[]>(() => [
    buildPassword({
      length: 18,
      useUpper: true,
      useLower: true,
      useNumbers: true,
      useSymbols: true,
      excludeAmbiguous: false,
    }).password,
  ]);
  const [poolSize, setPoolSize] = useState(
    UPPER.length + LOWER.length + NUMBERS.length + SYMBOLS.length
  );
  const [error, setError] = useState<string | null>(null);

  const regenerate = useCallback(
    (batchCount = 1, override?: Partial<{
      length: number;
      useUpper: boolean;
      useLower: boolean;
      useNumbers: boolean;
      useSymbols: boolean;
      excludeAmbiguous: boolean;
    }>) => {
      const opts = {
        length: override?.length ?? length,
        useUpper: override?.useUpper ?? useUpper,
        useLower: override?.useLower ?? useLower,
        useNumbers: override?.useNumbers ?? useNumbers,
        useSymbols: override?.useSymbols ?? useSymbols,
        excludeAmbiguous: override?.excludeAmbiguous ?? excludeAmbiguous,
      };
      const first = buildPassword(opts);
      if (first.error) {
        setError(first.error);
        setPasswords([]);
        setPoolSize(0);
        return;
      }
      const list = [first.password];
      for (let i = 1; i < batchCount; i++) {
        list.push(buildPassword(opts).password);
      }
      setError(null);
      setPoolSize(first.poolSize);
      setPasswords(list);
    },
    [length, useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]
  );

  const strength = useMemo(() => {
    if (!poolSize || passwords.length === 0) return { label: 'None', bits: 0, pct: 0, color: 'bg-slate-700', text: 'text-slate-400' };
    const bits = Math.round(length * Math.log2(poolSize));
    if (bits < 40) return { label: 'Weak', bits, pct: 25, color: 'bg-rose-500', text: 'text-rose-400' };
    if (bits < 60) return { label: 'Fair', bits, pct: 50, color: 'bg-amber-400', text: 'text-amber-400' };
    if (bits < 80) return { label: 'Strong', bits, pct: 75, color: 'bg-blue-500', text: 'text-blue-400' };
    return { label: 'Very Strong', bits, pct: 100, color: 'bg-emerald-500', text: 'text-emerald-400' };
  }, [length, poolSize, passwords.length]);

  function handleReset() {
    setLength(18);
    setUseUpper(true);
    setUseLower(true);
    setUseNumbers(true);
    setUseSymbols(true);
    setExcludeAmbiguous(false);
    setPasswords([]);
    setPoolSize(0);
    setError(null);
  }

  const allText = passwords.join('\n');

  return (
    <div className="space-y-7">
      {/* Output display */}
      <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-5 sm:p-7 space-y-4">
        {passwords.length === 1 ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <code className="font-mono text-xl sm:text-2xl font-semibold text-white break-all tracking-wide select-all">
              {passwords[0]}
            </code>
            <CopyButton text={passwords[0]} label="Copy" variant="primary" />
          </div>
        ) : passwords.length > 1 ? (
          <ul className="space-y-2.5">
            {passwords.map((pw, idx) => (
              <li
                key={`${pw}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#0b1328] border border-slate-800 px-4 py-2.5"
              >
                <code className="font-mono text-sm sm:text-base text-slate-100 break-all select-all">
                  {pw}
                </code>
                <CopyButton text={pw} label="Copy" className="px-3 py-1.5 text-xs min-h-[34px]" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">Select character sets below to generate a password.</p>
        )}

        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="text-slate-400">Estimated strength</span>
            <span className={`font-semibold ${strength.text}`}>
              {strength.label} {strength.bits > 0 ? `(${strength.bits} bits entropy)` : ''}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${strength.color}`}
              style={{ width: `${strength.pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="pw-length" className="text-sm font-medium text-slate-200">
              Password length
            </label>
            <span className="font-mono text-base font-semibold text-blue-400 tabular-nums">
              {length} characters
            </span>
          </div>
          <input
            id="pw-length"
            type="range"
            min="6"
            max="64"
            value={length}
            onChange={(e) => {
              const next = Number(e.target.value);
              setLength(next);
              regenerate(passwords.length || 1, { length: next });
            }}
            className="w-full accent-blue-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
            <span>6</span>
            <span>16</span>
            <span>32</span>
            <span>48</span>
            <span>64</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            {
              label: 'Uppercase (A–Z)',
              checked: useUpper,
              onToggle: (val: boolean) => {
                setUseUpper(val);
                regenerate(passwords.length || 1, { useUpper: val });
              },
            },
            {
              label: 'Lowercase (a–z)',
              checked: useLower,
              onToggle: (val: boolean) => {
                setUseLower(val);
                regenerate(passwords.length || 1, { useLower: val });
              },
            },
            {
              label: 'Numbers (0–9)',
              checked: useNumbers,
              onToggle: (val: boolean) => {
                setUseNumbers(val);
                regenerate(passwords.length || 1, { useNumbers: val });
              },
            },
            {
              label: 'Symbols (!@#$%...)',
              checked: useSymbols,
              onToggle: (val: boolean) => {
                setUseSymbols(val);
                regenerate(passwords.length || 1, { useSymbols: val });
              },
            },
            {
              label: 'Exclude ambiguous (I, l, 1, O, 0)',
              checked: excludeAmbiguous,
              onToggle: (val: boolean) => {
                setExcludeAmbiguous(val);
                regenerate(passwords.length || 1, { excludeAmbiguous: val });
              },
            },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-3 rounded-xl bg-[#070c1b] border border-slate-800/85 px-4 py-3 text-sm text-slate-200 cursor-pointer select-none hover:border-slate-700 transition-colors"
            >
              <input
                type="checkbox"
                checked={opt.checked}
                onChange={(e) => opt.onToggle(e.target.checked)}
                className="w-4 h-4 rounded accent-blue-500 cursor-pointer shrink-0"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <ValidationMessage message={error} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => regenerate(1)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer electric-glow min-h-[42px]"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Generate Password</span>
        </button>
        <button
          type="button"
          onClick={() => regenerate(5)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111a33] hover:bg-[#172344] border border-slate-700/70 px-4 py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer min-h-[42px]"
        >
          Generate 5
        </button>
        <DownloadButton
          label="Download .txt"
          disabled={passwords.length === 0}
          onClick={() => downloadTextFile('smartkit-passwords.txt', allText)}
        />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
