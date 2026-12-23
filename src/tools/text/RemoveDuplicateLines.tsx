import { useState, useMemo } from 'react';
import { CopyButton, DownloadButton, ResetButton, downloadTextFile, labelClassName } from '../../components/ToolActions';

const SAMPLE_LIST = `apple
banana
Apple
orange
banana
  mango  

grape
orange
mango`;

export function RemoveDuplicateLines() {
  const [input, setInput] = useState(SAMPLE_LIST);
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortOutput, setSortOutput] = useState(false);

  const result = useMemo(() => {
    const rawLines = input ? input.split(/\r?\n/) : [];
    const seen = new Set<string>();
    const unique: string[] = [];
    let removedCount = 0;

    for (const raw of rawLines) {
      const processed = trimLines ? raw.trim() : raw;
      if (removeEmpty && processed.trim() === '') {
        removedCount += 1;
        continue;
      }
      const key = ignoreCase ? processed.toLowerCase() : processed;
      if (seen.has(key)) {
        removedCount += 1;
      } else {
        seen.add(key);
        unique.push(processed);
      }
    }

    if (sortOutput) {
      unique.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: ignoreCase ? 'base' : 'variant' }));
    }

    return {
      originalCount: rawLines.length,
      uniqueCount: unique.length,
      removedCount,
      output: unique.join('\n'),
    };
  }, [input, ignoreCase, trimLines, removeEmpty, sortOutput]);

  function handleReset() {
    setInput('');
    setIgnoreCase(true);
    setTrimLines(true);
    setRemoveEmpty(true);
    setSortOutput(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-x-6 gap-y-3 rounded-2xl bg-[#070c1b] border border-slate-800/85 px-5 py-4">
        {[
          { id: 'opt-case', label: 'Ignore case', checked: ignoreCase, onChange: setIgnoreCase },
          { id: 'opt-trim', label: 'Trim whitespace', checked: trimLines, onChange: setTrimLines },
          { id: 'opt-empty', label: 'Remove blank lines', checked: removeEmpty, onChange: setRemoveEmpty },
          { id: 'opt-sort', label: 'Sort A–Z', checked: sortOutput, onChange: setSortOutput },
        ].map((opt) => (
          <label
            key={opt.id}
            htmlFor={opt.id}
            className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer select-none"
          >
            <input
              id={opt.id}
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.onChange(e.target.checked)}
              className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="dedup-input" className={labelClassName + ' mb-0'}>
              Input list (one item per line)
            </label>
            <span className="text-xs text-slate-400 tabular-nums">
              {result.originalCount} lines
            </span>
          </div>
          <textarea
            id="dedup-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            placeholder="Paste lines here..."
            className="w-full rounded-2xl bg-[#070c1b] border border-slate-700/80 p-4 text-sm font-mono text-slate-100 placeholder:text-slate-500 leading-relaxed focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="dedup-output" className={labelClassName + ' mb-0'}>
              Cleaned unique lines
            </label>
            <span className="text-xs text-blue-400 tabular-nums">
              {result.uniqueCount} unique · {result.removedCount} removed
            </span>
          </div>
          <textarea
            id="dedup-output"
            readOnly
            value={result.output}
            rows={10}
            placeholder="Unique output will appear here..."
            className="w-full rounded-2xl bg-[#060b18] border border-slate-800/90 p-4 text-sm font-mono text-slate-100 placeholder:text-slate-600 leading-relaxed focus:outline-none resize-y"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={result.output} label="Copy Unique Lines" variant="primary" />
        <DownloadButton
          label="Download .txt"
          disabled={!result.output}
          onClick={() => downloadTextFile('smartkit-unique-lines.txt', result.output)}
        />
        <ResetButton label="Clear & Reset" onClick={handleReset} />
      </div>
    </div>
  );
}
