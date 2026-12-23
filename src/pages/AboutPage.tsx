import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Globe2, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, TOOL_COUNT, getToolsByCategory } from '../data/tools';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <SeoHead
        title="About Us – SmartKit"
        description="Learn about SmartKit's mission to provide fast, accessible, browser-based online tools across calculators, text utilities, converters, generators, and productivity."
        path="/about"
        schemaType="AboutPage"
        schemaName="About SmartKit"
      />

      <header className="mb-12">
        <p className="text-sm font-medium text-blue-400 mb-3">About Us</p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Practical online tools, built for clarity and speed
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
          SmartKit is a global online tools platform offering free, browser-based utilities designed to simplify everyday calculations, text editing, unit conversions, code and password generation, and time tracking. Our goal is straightforward: give people worldwide one clean, dependable place to get routine tasks done without accounts, clutter, or unnecessary downloads.
        </p>
      </header>

      {/* Core Principles */}
      <section aria-labelledby="benefits-heading" className="mb-14">
        <h2 id="benefits-heading" className="text-2xl font-bold text-white mb-6">
          Benefits of using SmartKit
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              icon: Zap,
              title: 'Fast browser-side processing',
              text: 'Tools execute directly inside your web browser using local JavaScript, delivering immediate feedback without waiting on a server to process your inputs.',
            },
            {
              icon: ShieldCheck,
              title: 'No account required',
              text: 'Open any tool and start working right away. SmartKit does not require registration, passwords, or mandatory profile setup to access its utilities.',
            },
            {
              icon: Globe2,
              title: 'Accessible across devices worldwide',
              text: 'Every page uses clear English copy, metric and imperial options where relevant, keyboard-accessible controls, and responsive layouts for mobile, tablet, and desktop screens.',
            },
            {
              icon: Layers,
              title: 'Organized in one workspace',
              text: `Browse ${TOOL_COUNT} active tools across ${CATEGORIES.length} categories with instant search and quick copy, reset, and download actions built directly into each tool.`,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#101c38] border border-blue-500/25 flex items-center justify-center text-blue-400 mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What SmartKit Currently Offers */}
      <section aria-labelledby="categories-heading" className="border-t border-slate-800/80 pt-10 mb-12">
        <h2 id="categories-heading" className="text-2xl font-bold text-white mb-3">
          What you can do on SmartKit
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
          SmartKit currently provides {TOOL_COUNT} free utilities grouped into {CATEGORIES.length} focused categories:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((category) => {
            const toolsInCategory = getToolsByCategory(category.slug);
            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-5 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-base font-semibold text-white">{category.name}</h3>
                  <span className="text-xs font-mono text-blue-400 tabular-nums">
                    {toolsInCategory.length} {toolsInCategory.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{category.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="space-y-5 text-slate-300 leading-relaxed text-sm sm:text-base border-t border-slate-800/80 pt-10">
        <h2 className="text-2xl font-bold text-white">Our mission &amp; approach</h2>
        <p>
          Many everyday utility websites distract visitors with cluttered interfaces, forced sign-ups, or confusing layouts. SmartKit focuses on keeping every tool straightforward, readable, and consistent so students, professionals, writers, developers, and everyday users can finish tasks quickly and move on.
        </p>
        <p>
          To help keep SmartKit free to access as the platform grows, we may introduce clearly labeled, non-intrusive advertising in the future. Advertising scripts are not currently active on the site, and any future ad integration will be disclosed in our{' '}
          <Link to="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline decoration-blue-500/40 underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>

        <ul className="space-y-2.5 pt-2 text-sm text-slate-300">
          {[
            'Clear input validation and accessible error messages on tools',
            'Local browser processing for user inputs with no SmartKit backend database',
            'Copy, reset, and file download options where relevant',
            'Honest disclosures regarding tool limitations and site policies',
          ].map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Legal & CTA */}
      <div className="mt-12 rounded-2xl bg-[#0b1429] border border-slate-800/85 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Explore SmartKit or share feedback</h2>
          <p className="mt-1 text-sm text-slate-400">
            Browse all {TOOL_COUNT} live tools or visit our Contact page to send a message or tool suggestion.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            <span>Browse Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-[#070c1b] hover:bg-[#101a33] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-400">
        Review our{' '}
        <Link to="/privacy-policy" className="text-slate-300 hover:text-blue-400 underline underline-offset-2">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link to="/terms-and-conditions" className="text-slate-300 hover:text-blue-400 underline underline-offset-2">
          Terms &amp; Conditions
        </Link>{' '}
        for details on data handling and usage guidelines.
      </p>
    </div>
  );
}
