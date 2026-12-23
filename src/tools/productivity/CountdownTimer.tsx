import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Plus, Volume2, VolumeX } from 'lucide-react';
import { ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

const PRESETS = [
  { label: '1 min', seconds: 60 },
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: '15 min', seconds: 900 },
  { label: '25 min', seconds: 1500 },
  { label: '1 hour', seconds: 3600 },
];

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * 0.22 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.22);
      osc.stop(ctx.currentTime + idx * 0.22 + 0.6);
    });
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function CountdownTimer() {
  const [hoursInput, setHoursInput] = useState('0');
  const [minutesInput, setMinutesInput] = useState('5');
  const [secondsInput, setSecondsInput] = useState('0');

  const [initialDuration, setInitialDuration] = useState(300);
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const endTimeRef = useRef<number | null>(null);
  const baseTitleRef = useRef<string>(typeof document !== 'undefined' ? document.title : 'SmartKit');

  const computeInputSeconds = useCallback(() => {
    const h = Number(hoursInput || 0);
    const m = Number(minutesInput || 0);
    const s = Number(secondsInput || 0);
    if (Number.isNaN(h) || Number.isNaN(m) || Number.isNaN(s) || h < 0 || m < 0 || s < 0) {
      return { total: 0, error: 'Hours, minutes, and seconds must be non-negative numbers.' };
    }
    const total = Math.floor(h) * 3600 + Math.floor(m) * 60 + Math.floor(s);
    if (total <= 0) {
      return { total: 0, error: 'Set a duration greater than 0 seconds.' };
    }
    if (total > 86400 * 7) {
      return { total: 0, error: 'Please choose a duration under 7 days.' };
    }
    return { total, error: null };
  }, [hoursInput, minutesInput, secondsInput]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = window.setInterval(() => {
      if (endTimeRef.current === null) return;
      const diff = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setRemainingSeconds(diff);
      document.title = `${formatCountdown(diff)} – Countdown Timer | SmartKit`;

      if (diff <= 0) {
        window.clearInterval(timer);
        endTimeRef.current = null;
        setIsRunning(false);
        setIsComplete(true);
        document.title = `Time is up! – SmartKit`;
        if (soundEnabled) playCompletionChime();
      }
    }, 200);

    return () => window.clearInterval(timer);
  }, [isRunning, soundEnabled]);

  useEffect(() => {
    if (!isRunning && !isComplete) {
      baseTitleRef.current = document.title;
    }
  }, [isRunning, isComplete]);

  useEffect(() => {
    return () => {
      document.title = baseTitleRef.current;
    };
  }, []);

  function applyPreset(totalSeconds: number) {
    setIsRunning(false);
    setIsComplete(false);
    setError(null);
    endTimeRef.current = null;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    setHoursInput(String(h));
    setMinutesInput(String(m));
    setSecondsInput(String(s));
    setInitialDuration(totalSeconds);
    setRemainingSeconds(totalSeconds);
    document.title = baseTitleRef.current;
  }

  function handleStartPause() {
    if (isRunning) {
      setIsRunning(false);
      endTimeRef.current = null;
      return;
    }

    let targetSeconds = remainingSeconds;
    if (isComplete || targetSeconds <= 0) {
      const parsed = computeInputSeconds();
      if (parsed.error) {
        setError(parsed.error);
        return;
      }
      targetSeconds = parsed.total;
      setInitialDuration(targetSeconds);
      setRemainingSeconds(targetSeconds);
    } else if (remainingSeconds === initialDuration) {
      const parsed = computeInputSeconds();
      if (parsed.error) {
        setError(parsed.error);
        return;
      }
      targetSeconds = parsed.total;
      setInitialDuration(targetSeconds);
      setRemainingSeconds(targetSeconds);
    }

    setError(null);
    setIsComplete(false);
    endTimeRef.current = Date.now() + targetSeconds * 1000;
    setIsRunning(true);
  }

  function handleAddMinute() {
    const next = remainingSeconds + 60;
    setRemainingSeconds(next);
    setInitialDuration((prev) => Math.max(prev, next));
    setIsComplete(false);
    if (isRunning && endTimeRef.current !== null) {
      endTimeRef.current += 60 * 1000;
    }
  }

  function handleReset() {
    setIsRunning(false);
    setIsComplete(false);
    setError(null);
    endTimeRef.current = null;
    setHoursInput('0');
    setMinutesInput('5');
    setSecondsInput('0');
    setSoundEnabled(true);
    setInitialDuration(300);
    setRemainingSeconds(300);
    document.title = baseTitleRef.current;
  }

  function handleManualInputChange(type: 'h' | 'm' | 's', value: string) {
    if (type === 'h') setHoursInput(value);
    if (type === 'm') setMinutesInput(value);
    if (type === 's') setSecondsInput(value);

    const h = Number((type === 'h' ? value : hoursInput) || 0);
    const m = Number((type === 'm' ? value : minutesInput) || 0);
    const s = Number((type === 's' ? value : secondsInput) || 0);
    if (!Number.isNaN(h) && !Number.isNaN(m) && !Number.isNaN(s) && h >= 0 && m >= 0 && s >= 0) {
      const total = Math.floor(h) * 3600 + Math.floor(m) * 60 + Math.floor(s);
      if (!isRunning) {
        setInitialDuration(Math.max(1, total));
        setRemainingSeconds(total);
        setIsComplete(false);
        if (total > 0) setError(null);
      }
    }
  }

  const progress =
    initialDuration > 0 ? Math.min(100, Math.max(0, (remainingSeconds / initialDuration) * 100)) : 0;
  const ringRadius = 112;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-[#070c1b] border border-slate-800/90 py-10 px-6 flex flex-col items-center">
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 260 260"
            aria-hidden="true"
          >
            <circle
              cx="130"
              cy="130"
              r={ringRadius}
              fill="none"
              stroke="rgba(30,41,59,0.75)"
              strokeWidth="10"
            />
            <circle
              cx="130"
              cy="130"
              r={ringRadius}
              fill="none"
              stroke={isComplete ? '#10b981' : '#3b82f6'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-all duration-200"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="font-mono text-4xl sm:text-5xl font-bold text-white tabular-nums tracking-tight">
              {formatCountdown(remainingSeconds)}
            </p>
            {isComplete && (
              <p className="mt-2 text-sm font-medium text-emerald-400">Time is up</p>
            )}
          </div>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {isComplete
            ? 'Countdown complete. Time is up.'
            : isRunning
              ? 'Countdown timer running.'
              : ''}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleStartPause}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold transition-colors cursor-pointer min-w-[136px] min-h-[48px] ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                : 'bg-blue-600 hover:bg-blue-500 text-white electric-glow'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isRunning ? 'Pause' : isComplete ? 'Restart' : 'Start'}</span>
          </button>

          <button
            type="button"
            onClick={handleAddMinute}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-sm font-medium bg-[#111a33] hover:bg-[#172344] border border-slate-700/80 text-slate-100 transition-colors cursor-pointer min-h-[48px]"
          >
            <Plus className="w-4 h-4" />
            <span>1 min</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute completion chime' : 'Enable completion chime'}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium bg-[#111a33] hover:bg-[#172344] border border-slate-700/80 text-slate-200 transition-colors cursor-pointer min-h-[48px]"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound on' : 'Muted'}</span>
          </button>

          <ResetButton onClick={handleReset} className="min-h-[48px] px-5" />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs font-medium text-slate-400">Quick presets</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.seconds)}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-[#070c1b] border border-slate-800 text-slate-200 hover:border-blue-500/50 hover:text-white transition-colors cursor-pointer tabular-nums"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-md">
        <div>
          <label htmlFor="cd-hours" className={labelClassName}>
            Hours
          </label>
          <input
            id="cd-hours"
            type="number"
            min="0"
            max="99"
            disabled={isRunning}
            value={hoursInput}
            onChange={(e) => handleManualInputChange('h', e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="cd-mins" className={labelClassName}>
            Minutes
          </label>
          <input
            id="cd-mins"
            type="number"
            min="0"
            max="59"
            disabled={isRunning}
            value={minutesInput}
            onChange={(e) => handleManualInputChange('m', e.target.value)}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="cd-secs" className={labelClassName}>
            Seconds
          </label>
          <input
            id="cd-secs"
            type="number"
            min="0"
            max="59"
            disabled={isRunning}
            value={secondsInput}
            onChange={(e) => handleManualInputChange('s', e.target.value)}
            className={inputClassName}
          />
        </div>
      </div>

      <ValidationMessage message={error} />
    </div>
  );
}
