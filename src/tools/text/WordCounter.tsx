import { useState, useMemo } from 'react';
import { CopyButton, DownloadButton, ResetButton, downloadTextFile, labelClassName } from '../../components/ToolActions';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'are', 'was', 'were', 'have', 'has', 'had',
  'not', 'but', 'you', 'your', 'from', 'they', 'their', 'been', 'will', 'would', 'can',
  'into', 'about', 'more', 'also', 'than', 'then', 'when', 'where', 'what', 'which', 'who',
]);

const SAMPLE_TEXT = `SmartKit brings together essential online utilities in one clean workspace. Whether you are drafting an article, verifying character limits, converting measurements, or generating strong passwords, every calculation runs privately inside your browser.

Good writing stays clear, concise, and focused on what the reader needs most.`;

export function WordCounter() {
  const [text, setText] = useState(SAMPLE_TEXT);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const charCount = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? text.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingMinutes = wordCount / 225;
    const speakingMinutes = wordCount / 140;

    // Keyword density (ignoring short words & stop words)
    const freq = new Map<string, number>();
    for (const raw of words) {
      const clean = raw.toLowerCase().replace(/[^a-z0-9'-]/g, '');
      if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
      freq.set(clean, (freq.get(clean) ?? 0) + 1);
    }

    const topWords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word,
        count,
        percent: wordCount > 0 ? (count / wordCount) * 100 : 0,
      }));

    return {
      wordCount,
      charCount,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingLabel: formatDuration(readingMinutes),
      speakingLabel: formatDuration(speakingMinutes),
      topWords,
    };
  }, [text]);

  function formatDuration(minutes: number): string {
    if (minutes <= 0) return '0 sec';
    const totalSeconds = Math.ceil(minutes * 60);
    if (totalSeconds < 60) return `${totalSeconds} sec`;
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 tabular-nums">
        <div className="rounded-xl bg-[#070c1b] border border-slate-800/85 p-4">
          <p className="text-xs text-slate-400">Words</p>
          <p className="mt-1 text-2xl sm:text-3xl font-bold text-white font-mono">
            {stats.wordCount.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-[#070c1b] border border-slate-800/85 p-4">
          <p className="text-xs text-slate-400">Characters</p>
          <p className="mt-1 text-2xl sm:text-3xl font-bold text-white font-mono">
            {stats.charCount.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-[#070c1b] border border-slate-800/85 p-4">
          <p className="text-xs text-slate-400">Sentences</p>
          <p className="mt-1 text-2xl sm:text-3xl font-bold text-white font-mono">
            {stats.sentences.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-[#070c1b] border border-slate-800/85 p-4">
          <p className="text-xs text-slate-400">Paragraphs</p>
          <p className="mt-1 text-2xl sm:text-3xl font-bold text-white font-mono">
            {stats.paragraphs.toLocaleString()}
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="word-counter-input" className={labelClassName + ' mb-0'}>
            Your text
          </label>
          <span className="text-xs text-slate-400 tabular-nums">
            No spaces: {stats.charsNoSpaces.toLocaleString()} · Read: {stats.readingLabel} · Speak: {stats.speakingLabel}
          </span>
        </div>
        <textarea
          id="word-counter-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
          placeholder="Type or paste your text here..."
          className="w-full rounded-2xl bg-[#070c1b] border border-slate-700/80 p-4 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 leading-relaxed focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={text} label="Copy Text" variant="primary" />
        <DownloadButton
          label="Download .txt"
          disabled={!text}
          onClick={() => downloadTextFile('smartkit-text.txt', text)}
        />
        <ResetButton label="Clear" onClick={() => setText('')} />
      </div>

      {stats.topWords.length > 0 && (
        <div className="pt-6 border-t border-slate-800/80">
          <h3 className="text-sm font-semibold text-white mb-4">Top keywords</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 tabular-nums">
            {stats.topWords.map((item) => (
              <div
                key={item.word}
                className="flex items-center justify-between rounded-xl bg-[#070c1b] border border-slate-800/80 px-4 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-200 truncate">{item.word}</span>
                <span className="text-xs font-mono text-slate-400 shrink-0 ml-3">
                  {item.count}× ({item.percent.toFixed(1)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
