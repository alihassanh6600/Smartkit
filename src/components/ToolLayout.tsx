import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ShieldCheck,
  BookOpen,
  Lightbulb,
  AlertCircle,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { getToolBySlug, type ToolDefinition } from '../data/tools';
import { TOOL_CONTENT } from '../data/toolContent';
import { ToolCard } from './ToolCard';
import { SeoHead } from './SeoHead';

interface ToolLayoutProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const Icon = tool.icon;
  const guide = TOOL_CONTENT[tool.slug];
  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is ToolDefinition => Boolean(item));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/tools/${tool.slug}`}
        schemaType="WebApplication"
        schemaName={`${tool.name} – SmartKit`}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400">
          <li>
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          </li>
          <li>
            <Link
              to={`/category/${tool.category}`}
              className="hover:text-white transition-colors"
            >
              {tool.categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          </li>
          <li className="text-slate-200 font-medium" aria-current="page">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Heading */}
      <header className="mb-8 sm:mb-10 max-w-3xl">
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0f1a36] border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="text-xs font-medium text-slate-400 flex items-center gap-2">
            <span>{tool.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              Runs locally in browser
            </span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {tool.name}
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          {tool.longDescription}
        </p>
      </header>

      {/* Main Tool Workspace + Helpful Side Column */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <section className="xl:col-span-9 rounded-3xl bg-[#0a1224] border border-slate-800/85 p-5 sm:p-8 shadow-2xl shadow-black/40">
          {children}
        </section>

        <aside className="xl:col-span-3 space-y-6">
          <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6">
            <h2 className="text-sm font-semibold text-white mb-4">How to use</h2>
            <ol className="space-y-3 text-sm text-slate-400 leading-relaxed">
              {tool.howToUse.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-blue-400 mt-0.5 shrink-0 tabular-nums">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {guide && guide.tips.length > 0 && (
            <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6">
              <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>Quick tips</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-400 leading-relaxed">
                {guide.tips.map((tip) => (
                  <li key={tip} className="flex gap-2.5">
                    <span className="mt-2 w-1 h-1 rounded-full bg-blue-400 shrink-0" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Original Explanatory Guide & FAQs */}
      {guide && (
        <article className="mt-14 pt-12 border-t border-slate-800/80 max-w-5xl space-y-12">
          {/* Overview */}
          <section aria-labelledby="guide-overview-heading">
            <h2
              id="guide-overview-heading"
              className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 mb-3"
            >
              <BookOpen className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>About the {tool.name}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
              {guide.overview}
            </p>
          </section>

          {/* Formula / Working Explanation */}
          <section aria-labelledby="guide-formula-heading">
            <h2
              id="guide-formula-heading"
              className="text-lg sm:text-xl font-bold text-white mb-4"
            >
              {guide.howItWorksTitle}
            </h2>
            <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-5 sm:p-6">
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
                {guide.howItWorks.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Practical Examples */}
          <section aria-labelledby="guide-examples-heading">
            <h2
              id="guide-examples-heading"
              className="text-lg sm:text-xl font-bold text-white mb-4"
            >
              Practical examples
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guide.examples.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-5 flex flex-col gap-2"
                >
                  <h3 className="text-sm font-semibold text-white">{ex.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    <span className="font-medium text-slate-300">Input:</span> {ex.input}
                  </p>
                  <p className="text-xs sm:text-sm text-blue-300 font-medium">
                    <span className="text-slate-300">Result:</span> {ex.output}
                  </p>
                  {ex.note && (
                    <p className="text-xs text-slate-400 pt-1 leading-relaxed">{ex.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Limitations & Common Mistakes */}
          <section aria-labelledby="guide-limits-heading">
            <h2
              id="guide-limits-heading"
              className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 mb-4"
            >
              <AlertCircle className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>Important limitations &amp; common mistakes</span>
            </h2>
            <ul className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-5 sm:p-6 space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {guide.limitations.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section aria-labelledby="guide-faq-heading">
            <h2
              id="guide-faq-heading"
              className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 mb-4"
            >
              <HelpCircle className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>Frequently asked questions</span>
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl bg-[#0a1224] border border-slate-800/85 open:border-blue-500/35 transition-colors"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-sm sm:text-base font-medium text-white select-none">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </article>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-14 pt-12 border-t border-slate-800/80">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Related tools</h2>
              <p className="text-sm text-slate-400 mt-1">
                Continue your workflow with these companion utilities.
              </p>
            </div>
            <Link
              to={`/category/${tool.category}`}
              className="text-sm font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              More in {tool.categoryLabel}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
