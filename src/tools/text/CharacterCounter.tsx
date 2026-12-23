import { useState, useMemo } from 'react';
import { CopyButton, DownloadButton, ResetButton, downloadTextFile, labelClassName } from '../../components/ToolActions';

const LIMITS = [
  { label: 'SEO Meta Title', max: 60 },
  { label: 'SEO Meta Description', max: 160 },
  { label: 'Standard SMS Segment', max: 160 },
  { label: 'X / Twitter Post', max: 280 },
  { label: 'LinkedIn Post Preview', max: 210 },
];

export function CharacterCounter() {
  const [text, setText] = useState(
    'SmartKit provides fast, accurate, and private browser-based utilities for everyday calculations, text editing, unit conversions, and productivity.'
  );

  const metrics = useMemo(() => {
    const withSpaces = text.length;
    const withoutSpaces = text.replace(/\s/g, '').length;
    const letters = (text.match(/[a-zA-Z]/g) ?? []).length;
    const digits = (text.match(/\d/g) ?? []).length;
    const punctuation = (text.match(/[.,!?;:'"()\-—[\]{}]/g) ?? []).length;
    const lines = text.length === 0 ? 0 : text.split(/\n/).length;
    const utf8Bytes = new TextEncoder().encode(text).length;

    return {
      withSpaces,
      withoutSpaces,
      letters,
      digits,
      punctuation,
      lines,
      utf8Bytes,
    };
  }, [text]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
        {[
          { label: 'With spaces', value: metrics.withSpaces },
          { label: 'No spaces', value: metrics.withoutSpaces },
          { label: 'Letters', value: metrics.letters },
          { label: 'Digits', value: metrics.digits },
          { label: 'Lines', value: metrics.lines },
          { label: 'UTF-8 bytes', value: metrics.utf8Bytes },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[#070c1b] border border-slate-800/85 p-3.5"
          >
            <p className="text-xs text-slate-400">{item.label}</p>
            <p className="mt-1 text-xl font-bold text-white font-mono">
              {item.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="char-counter-input" className={labelClassName + ' mb-0'}>
            Text to measure
          </label>
          <span className="text-xs text-slate-400 tabular-nums">
            Punctuation marks: {metrics.punctuation}
          </span>
        </div>
        <textarea
          id="char-counter-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          placeholder="Paste or type text to count exact characters..."
          className="w-full rounded-2xl bg-[#070c1b] border border-slate-700/80 p-4 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 leading-relaxed focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={text} label="Copy Text" variant="primary" />
        <DownloadButton
          label="Download .txt"
          disabled={!text}
          onClick={() => downloadTextFile('smartkit-characters.txt', text)}
        />
        <ResetButton label="Clear" onClick={() => setText('')} />
      </div>

      <div className="pt-6 border-t border-slate-800/80 space-y-4">
        <h3 className="text-sm font-semibold text-white">Platform &amp; SEO length checks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
          {LIMITS.map((limit) => {
            const ratio = Math.min(100, (metrics.withSpaces / limit.max) * 100);
            const over = metrics.withSpaces > limit.max;
            const remaining = limit.max - metrics.withSpaces;
            return (
              <div
                key={limit.label}
                className="rounded-xl bg-[#070c1b] border border-slate-800/80 p-4"
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-medium text-slate-200">{limit.label}</span>
                  <span className={`font-mono ${over ? 'text-rose-400' : 'text-slate-400'}`}>
                    {metrics.withSpaces} / {limit.max}{' '}
                    {over ? `(${Math.abs(remaining)} over)` : `(${remaining} left)`}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      over ? 'bg-rose-500' : ratio > 85 ? 'bg-amber-400' : 'bg-blue-500'
                    }`}
                    style={{ width: `${ratio}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
