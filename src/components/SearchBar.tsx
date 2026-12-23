import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { searchTools, type ToolDefinition } from '../data/tools';

interface SearchBarProps {
  placeholder?: string;
  size?: 'lg' | 'md';
  autoFocus?: boolean;
  onSelect?: (tool: ToolDefinition) => void;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search calculators, converters, text tools, generators...',
  size = 'lg',
  autoFocus = false,
  onSelect,
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query).slice(0, 7), [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function openTool(tool: ToolDefinition) {
    setIsOpen(false);
    setQuery('');
    if (onSelect) {
      onSelect(tool);
    }
    navigate(`/tools/${tool.slug}`);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      setIsOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results[activeIndex];
      if (target) {
        openTool(target);
      } else if (query.trim()) {
        setIsOpen(false);
        navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
      }
    }
  }

  const heightClass = size === 'lg' ? 'h-14 pl-12 pr-12 text-base' : 'h-11 pl-10 pr-10 text-sm';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative">
        <Search
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-slate-400 ${
            size === 'lg' ? 'left-4 w-5 h-5' : 'left-3.5 w-4 h-4'
          }`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search SmartKit tools"
          aria-expanded={isOpen}
          aria-controls="smartkit-search-results"
          aria-autocomplete="list"
          aria-activedescendant={
            isOpen && results[activeIndex]
              ? `smartkit-search-option-${activeIndex}`
              : undefined
          }
          role="combobox"
          autoComplete="off"
          className={`w-full rounded-2xl bg-[#0a1226]/95 border border-slate-700/80 text-slate-100 placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-150 shadow-xl shadow-black/40 ${heightClass}`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isOpen && (query.trim().length > 0 || results.length > 0) && (
        <div
          className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#0b1328] border border-slate-700/85 shadow-2xl shadow-black/70 overflow-hidden z-40"
        >
          {results.length > 0 ? (
            <div
              id="smartkit-search-results"
              role="listbox"
              aria-label="Matching tools"
              className="divide-y divide-slate-800/70"
            >
              {results.map((tool, index) => {
                const Icon = tool.icon;
                const isActive = index === activeIndex;
                return (
                  <div
                    key={tool.slug}
                    id={`smartkit-search-option-${index}`}
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => openTool(tool)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 text-left transition-colors cursor-pointer ${
                      isActive ? 'bg-[#122042] text-white' : 'text-slate-200 hover:bg-[#101c3a]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0d1832] border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100 truncate">
                        <span className="truncate">{tool.name}</span>
                        <span className="text-xs font-normal text-slate-400 shrink-0">
                          · {tool.categoryLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{tool.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-6 text-center">
              <p className="text-sm font-medium text-slate-200">No tools matched &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-400 mt-1">
                Try searching for &ldquo;age&rdquo;, &ldquo;BMI&rdquo;, &ldquo;QR&rdquo;, &ldquo;password&rdquo;, or &ldquo;timer&rdquo;.
              </p>
            </div>
          )}

          {query.trim() && results.length > 0 && (
            <div className="border-t border-slate-800/80 bg-[#080f20] px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Showing top {results.length} matching {results.length === 1 ? 'tool' : 'tools'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
                }}
                className="text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                View all matches
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
