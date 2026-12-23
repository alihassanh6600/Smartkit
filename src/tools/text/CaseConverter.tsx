import { useState } from 'react';
import { Undo2 } from 'lucide-react';
import { CopyButton, DownloadButton, ResetButton, downloadTextFile, labelClassName } from '../../components/ToolActions';

const MINOR_WORDS = new Set([
  'a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'of', 'in',
]);

function toSentenceCase(input: string): string {
  const lowered = input.toLowerCase();
  return lowered.replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (match) => match.toUpperCase());
}

function toTitleCase(input: string): string {
  const parts = input.toLowerCase().split(/(\s+)/);
  const wordIndices = parts
    .map((part, idx) => (part.trim() ? idx : -1))
    .filter((idx) => idx !== -1);
  if (wordIndices.length === 0) return input.toLowerCase();
  const firstWordIdx = wordIndices[0];
  const lastWordIdx = wordIndices[wordIndices.length - 1];

  return parts
    .map((part, idx) => {
      if (!part.trim()) return part;
      const isEdgeWord = idx === firstWordIdx || idx === lastWordIdx;
      if (!isEdgeWord && MINOR_WORDS.has(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');
}

function toCapitalizedWords(input: string): string {
  return input.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

function toAlternatingCase(input: string): string {
  let toggle = false;
  return input
    .split('')
    .map((ch) => {
      if (/[a-zA-Z]/.test(ch)) {
        const out = toggle ? ch.toUpperCase() : ch.toLowerCase();
        toggle = !toggle;
        return out;
      }
      return ch;
    })
    .join('');
}

function toInverseCase(input: string): string {
  return input
    .split('')
    .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
    .join('');
}

function splitWords(input: string): string[] {
  return input
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[\s_\-]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

function toCamelCase(input: string): string {
  const words = splitWords(input);
  return words
    .map((word, index) => (index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join('');
}

function toSnakeCase(input: string): string {
  return splitWords(input).join('_');
}

function toKebabCase(input: string): string {
  return splitWords(input).join('-');
}

const CONVERSIONS: { label: string; transform: (s: string) => string }[] = [
  { label: 'UPPERCASE', transform: (s) => s.toUpperCase() },
  { label: 'lowercase', transform: (s) => s.toLowerCase() },
  { label: 'Sentence case', transform: toSentenceCase },
  { label: 'Title Case', transform: toTitleCase },
  { label: 'Capitalize Words', transform: toCapitalizedWords },
  { label: 'aLtErNaTiNg cAsE', transform: toAlternatingCase },
  { label: 'Inverse Case', transform: toInverseCase },
  { label: 'camelCase', transform: toCamelCase },
  { label: 'snake_case', transform: toSnakeCase },
  { label: 'kebab-case', transform: toKebabCase },
];

export function CaseConverter() {
  const [text, setText] = useState(
    'SmartKit makes transforming text formatting effortless across every project.'
  );
  const [previous, setPrevious] = useState<string | null>(null);
  const [lastMode, setLastMode] = useState<string | null>(null);

  function applyTransform(label: string, transform: (s: string) => string) {
    if (!text) return;
    setPrevious(text);
    setText(transform(text));
    setLastMode(label);
  }

  function handleUndo() {
    if (previous !== null) {
      setText(previous);
      setPrevious(null);
      setLastMode(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="case-converter-input" className={labelClassName + ' mb-0'}>
            Enter or paste text
          </label>
          <span className="text-xs text-slate-400 tabular-nums">
            {text.length.toLocaleString()} characters
            {lastMode ? ` · Applied ${lastMode}` : ''}
          </span>
        </div>
        <textarea
          id="case-converter-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder="Type or paste text to convert letter case..."
          className="w-full rounded-2xl bg-[#070c1b] border border-slate-700/80 p-4 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 leading-relaxed focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
        />
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Choose a conversion</p>
        <div className="flex flex-wrap gap-2">
          {CONVERSIONS.map((item) => (
            <button
              key={item.label}
              type="button"
              disabled={!text}
              onClick={() => applyTransform(item.label, item.transform)}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                lastMode === item.label
                  ? 'bg-blue-600/20 border-blue-500/60 text-blue-200'
                  : 'bg-[#070c1b] border-slate-700/80 text-slate-200 hover:border-blue-500/50 hover:text-white hover:bg-[#101a33]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyButton text={text} label="Copy Output" variant="primary" />
        <DownloadButton
          label="Download .txt"
          disabled={!text}
          onClick={() => downloadTextFile('smartkit-converted-text.txt', text)}
        />
        {previous !== null && (
          <button
            type="button"
            onClick={handleUndo}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium bg-[#111a33] text-slate-200 hover:text-white border border-slate-700/70 transition-colors cursor-pointer min-h-[40px]"
          >
            <Undo2 className="w-4 h-4" />
            <span>Undo</span>
          </button>
        )}
        <ResetButton
          label="Clear"
          onClick={() => {
            setPrevious(null);
            setText('');
            setLastMode(null);
          }}
        />
      </div>
    </div>
  );
}
