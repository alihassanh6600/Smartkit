import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ToolDefinition } from '../data/tools';

interface ToolCardProps {
  tool: ToolDefinition;
  compact?: boolean;
}

export function ToolCard({ tool, compact = false }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col h-full rounded-2xl bg-[#0b1224] border border-slate-800/85 p-5 sm:p-6 electric-glow-hover focus-visible:outline-blue-400"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="w-11 h-11 rounded-xl bg-[#101c38] border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:border-blue-400/50 transition-colors shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <ArrowUpRight
          className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
          aria-hidden="true"
        />
      </div>

      <div className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-1.5">
        <span>{tool.categoryLabel}</span>
        {tool.isRecent && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-blue-400">Recently added</span>
          </>
        )}
      </div>

      <h3 className="text-base font-semibold text-slate-100 group-hover:text-white transition-colors leading-snug">
        {tool.name}
      </h3>

      {!compact && (
        <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-2 flex-1">
          {tool.description}
        </p>
      )}
    </Link>
  );
}
