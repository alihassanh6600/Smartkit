import { useMemo, useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  TOOLS,
  getCategoryBySlug,
  searchTools,
  type CategorySlug,
} from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ToolsDirectoryPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const activeCategory = getCategoryBySlug(categorySlug);
  const isUnknownCategory = Boolean(categorySlug && !activeCategory);

  const filteredTools = useMemo(() => {
    const matched = searchTools(query);
    if (activeCategory) {
      return matched.filter((t) => t.category === activeCategory.slug);
    }
    return matched;
  }, [query, activeCategory]);

  function handleQueryChange(next: string) {
    setQuery(next);
    if (next.trim()) {
      setSearchParams({ q: next }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  function handleCategoryClick(slug: CategorySlug | 'all') {
    const suffix = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : '';
    if (slug === 'all') {
      navigate(`/tools${suffix}`);
    } else {
      navigate(`/category/${slug}${suffix}`);
    }
  }

  const pageTitle = activeCategory
    ? activeCategory.seoTitle
    : 'All Free Online Tools – SmartKit Directory';
  const pageDescription = activeCategory
    ? activeCategory.seoDescription
    : 'Browse and filter every free SmartKit tool across calculators, text utilities, unit converters, generators, and productivity timers.';

  if (isUnknownCategory) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-in">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        path={activeCategory ? `/category/${activeCategory.slug}` : '/tools'}
        schemaType="CollectionPage"
        schemaName={pageTitle}
      />

      <header className="mb-8 sm:mb-10 max-w-3xl">
        <p className="text-sm font-medium text-blue-400 mb-2">
          {activeCategory ? 'Category' : 'Tool Directory'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {activeCategory ? activeCategory.name : 'All SmartKit Tools'}
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          {activeCategory
            ? activeCategory.description
            : 'Filter by category or search instantly to launch any browser-based utility.'}
        </p>
      </header>

      {/* Search & Category Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Filter tools by name or keyword..."
            aria-label="Filter tools"
            className="w-full h-11 rounded-xl bg-[#0a1226] border border-slate-700/80 pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a1224] border border-slate-800/85"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!activeCategory}
            onClick={() => handleCategoryClick('all')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !activeCategory
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            All ({TOOLS.length})
          </button>
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory?.slug === category.slug;
            const count = TOOLS.filter((t) => t.category === category.slug).length;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryClick(category.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-5 flex items-center justify-between text-xs sm:text-sm text-slate-400 tabular-nums">
        <span>
          Showing {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
          {activeCategory ? ` in ${activeCategory.name}` : ''}
          {query.trim() ? ` matching “${query.trim()}”` : ''}
        </span>
        {(query || activeCategory) && (
          <Link
            to="/tools"
            onClick={() => setQuery('')}
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Reset filters
          </Link>
        )}
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#0a1224] border border-slate-800/85 p-12 text-center">
          <p className="text-lg font-semibold text-white">No tools found</p>
          <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
            We couldn&apos;t find any tool matching your current filter. Try clearing the search term or browsing all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              navigate('/tools');
            }}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            Show all tools
          </button>
        </div>
      )}
    </div>
  );
}
