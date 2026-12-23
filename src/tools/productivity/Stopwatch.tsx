import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Flag } from 'lucide-react';
import { CopyButton, DownloadButton, ResetButton, downloadTextFile } from '../../components/ToolActions';

interface LapEntry {
  number: number;
  splitMs: number;
  totalMs: number;
}

function formatTime(ms: number): string {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSeconds = Math.floor(totalCs / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  const hh = hours > 0 ? `${String(hours).padStart(2, '0')}:` : '';
  return `${hh}${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export function Stopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<LapEntry[]>([]);

  const startRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const tick = useCallback(() => {
    const now = performance.now();
    setElapsedMs(accumulatedRef.current + (now - startRef.current));
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const handleToggle = useCallback(() => {
    if (isRunning) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      accumulatedRef.current += performance.now() - startRef.current;
      setElapsedMs(accumulatedRef.current);
      setIsRunning(false);
    } else {
      startRef.current = performance.now();
      setIsRunning(true);
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [isRunning, tick]);

  const handleLap = useCallback(() => {
    if (!isRunning && elapsedMs === 0) return;
    const current = isRunning
      ? accumulatedRef.current + (performance.now() - startRef.current)
      : elapsedMs;
    setLaps((prev) => {
      const lastTotal = prev.length > 0 ? prev[0].totalMs : 0;
      return [
        {
          number: prev.length + 1,
          splitMs: Math.max(0, current - lastTotal),
          totalMs: current,
        },
        ...prev,
      ];
    });
  }, [isRunning, elapsedMs]);

  const handleReset = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    accumulatedRef.current = 0;
    startRef.current = 0;
    setElapsedMs(0);
    setIsRunning(false);
    setLaps([]);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleToggle();
      } else if (e.key.toLowerCase() === 'l' && isRunning) {
        handleLap();
      } else if (e.key.toLowerCase() === 'r' && !isRunning && elapsedMs > 0) {
        handleReset();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggle, handleLap, handleReset, isRunning, elapsedMs]);

  const fastestSplit =
    laps.length >= 2 ? Math.min(...laps.map((l) => l.splitMs)) : null;
  const slowestSplit =
    laps.length >= 2 ? Math.max(...laps.map((l) => l.splitMs)) : null;

  const csvContent =
    laps.length > 0
      ? [
          'Lap,Split Time,Total Time',
          ...laps
            .slice()
            .reverse()
            .map((l) => `${l.number},${formatTime(l.splitMs)},${formatTime(l.totalMs)}`),
        ].join('\n')
      : '';

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-[#070c1b] border border-slate-800/90 py-12 px-6 text-center">
        <p className="font-mono text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tight text-white tabular-nums leading-none">
          {formatTime(elapsedMs)}
        </p>
        <p className="mt-4 text-xs text-slate-500">
          Shortcuts: Space to start/pause · L for lap · R to reset
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold transition-colors cursor-pointer min-w-[136px] min-h-[48px] ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                : 'bg-blue-600 hover:bg-blue-500 text-white electric-glow'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isRunning ? 'Pause' : elapsedMs > 0 ? 'Resume' : 'Start'}</span>
          </button>

          <button
            type="button"
            onClick={handleLap}
            disabled={!isRunning}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium bg-[#111a33] hover:bg-[#172344] border border-slate-700/80 text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[48px]"
          >
            <Flag className="w-4 h-4" />
            <span>Lap</span>
          </button>

          <ResetButton onClick={handleReset} className="min-h-[48px] px-6" />
        </div>
      </div>

      {laps.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-white">
              Recorded laps ({laps.length})
            </h3>
            <div className="flex items-center gap-2">
              <CopyButton text={csvContent} label="Copy CSV" className="py-1.5 text-xs min-h-[36px]" />
              <DownloadButton
                label="Download CSV"
                className="py-1.5 text-xs min-h-[36px]"
                onClick={() => downloadTextFile('smartkit-stopwatch-laps.csv', csvContent, 'text/csv;charset=utf-8')}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/85 bg-[#070c1b] overflow-hidden">
            <table className="w-full text-sm tabular-nums">
              <thead className="border-b border-slate-800 bg-[#0b1328] text-xs font-medium text-slate-400">
                <tr>
                  <th className="py-3 px-4 text-left">Lap</th>
                  <th className="py-3 px-4 text-right">Split</th>
                  <th className="py-3 px-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono">
                {laps.map((lap) => {
                  const isFastest = fastestSplit !== null && lap.splitMs === fastestSplit;
                  const isSlowest = slowestSplit !== null && lap.splitMs === slowestSplit && fastestSplit !== slowestSplit;
                  return (
                    <tr key={lap.number} className="hover:bg-[#0e1730]/70 transition-colors">
                      <td className="py-3 px-4 text-slate-300">
                        #{lap.number}
                        {isFastest && (
                          <span className="ml-2 font-sans text-xs text-emerald-400">Fastest</span>
                        )}
                        {isSlowest && (
                          <span className="ml-2 font-sans text-xs text-rose-400">Slowest</span>
                        )}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-medium ${
                          isFastest
                            ? 'text-emerald-400'
                            : isSlowest
                            ? 'text-rose-400'
                            : 'text-slate-100'
                        }`}
                      >
                        {formatTime(lap.splitMs)}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-400">
                        {formatTime(lap.totalMs)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
