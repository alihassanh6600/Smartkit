import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  const suggestions = TOOLS.filter((t) => t.isPopular).slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center animate-fade-in">
      <SeoHead
        title="Page Not Found – SmartKit"
        description="The page you requested could not be found. Search SmartKit to jump straight to our calculators, converters, text tools, and generators."
        robots="noindex, follow"
        noCanonical
        schemaType="WebPage"
        schemaName="Page Not Found"
      />
      <p className="font-mono text-sm font-semibold text-blue-400 mb-3">404</p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
        This page could not be found
      </h1>
      <p className="mt-4 text-base text-slate-400 max-w-lg mx-auto">
        The link may have moved or been mistyped. Search for a tool below or return to the homepage.
      </p>

      <div className="mt-8 max-w-xl mx-auto text-left">
        <SearchBar size="md" placeholder="Search for a SmartKit tool..." />
      </div>

      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="mt-16 text-left">
        <h2 className="text-lg font-semibold text-white mb-5">Popular tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {suggestions.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  );
}
