import { useState, useCallback } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';

export function useClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = useCallback(async (text: string, key = 'default') => {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
    return true;
  }, []);

  return { copiedKey, copy };
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 100);
}

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = '',
  disabled = false,
  variant = 'secondary',
}: CopyButtonProps) {
  const { copiedKey, copy } = useClipboard();
  const isCopied = copiedKey === 'btn';

  const variantClasses = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-500 border border-blue-500/60 shadow-sm shadow-blue-900/40',
    secondary:
      'bg-[#111a33] text-slate-200 hover:bg-[#172344] hover:text-white border border-slate-700/70',
    ghost:
      'bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent',
  }[variant];

  return (
    <button
      type="button"
      onClick={() => copy(text, 'btn')}
      disabled={disabled || !text}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[40px] ${variantClasses} ${className}`}
    >
      {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
      <span>{isCopied ? copiedLabel : label}</span>
    </button>
  );
}

interface ResetButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export function ResetButton({ onClick, label = 'Reset', className = '' }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/70 border border-slate-700/70 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${className}`}
    >
      <RotateCcw className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

interface DownloadButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function DownloadButton({
  onClick,
  label = 'Download',
  disabled = false,
  className = '',
}: DownloadButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium bg-[#111a33] text-slate-200 hover:bg-[#172344] hover:text-white border border-slate-700/70 transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[40px] ${className}`}
    >
      <Download className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

interface AdSlotProps {
  format?: 'leaderboard' | 'rectangle';
  label?: string;
  className?: string;
}

/**
 * Future-ready ad slot wrapper. Renders nothing until live advertising code
 * is approved and enabled so no empty placeholder boxes are displayed.
 */
export function AdSlot(_props: AdSlotProps) {
  return null;
}

export function ValidationMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="mt-2 text-xs font-medium text-rose-400 flex items-center gap-1.5"
    >
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export const inputClassName =
  'w-full rounded-xl bg-[#070c1b] border border-slate-700/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-colors tabular-nums min-h-[44px]';

export const labelClassName = 'block text-sm font-medium text-slate-200 mb-2';
