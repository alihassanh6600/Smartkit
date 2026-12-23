import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Globe2, Smartphone } from 'lucide-react';
import { CATEGORIES, TOOLS, TOOL_COUNT, getToolsByCategory } from '../data/tools';
import { SearchBar } from '../components/SearchBar';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';

const HERO_IMAGE = '/src/assets/images/smartkit_hero_backdrop_1797612402515.jpg';

const quickLinks = [
  { label: 'Age Calculator', slug: 'age-calculator' },
  { label: 'QR Code Generator', slug: 'qr-code-generator' },
  { label: 'Password Generator', slug: 'password-generator' },
  { label: 'Word Counter', slug: 'word-counter' },
  { label: 'BMI Calculator', slug: 'bmi-calculator' },
];

export function HomePage() {
  const popularTools = TOOLS.filter((t) => t.isPopular);
  const recentTools = TOOLS.filter((t) => t.isRecent);
  const featuredTools = TOOLS.filter((t) => t.isFeatured);

  return (
    <div className="animate-fade-in">
      <SeoHead
        title="SmartKit – Fast, Free Online Tools in Your Browser"
        description={`Use ${TOOL_COUNT} free browser-based calculators, converters, text utilities, QR code and password generators, stopwatch, and countdown timer with no sign-up required.`}
        path="/"
        schemaType="WebApplication"
        schemaName="SmartKit"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/75">
        <div className="absolute inset-0 bg-[#050814]" aria-hidden="true">
          <img
            src={HERO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/75 via-[#050814]/65 to-[#050814]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.18),transparent_55%)]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
          <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
            Fast, Free Online Tools in Your Browser
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto">
            Smart everyday tools, built for speed and privacy.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Access accurate calculators, text utilities, unit converters, generators, and timers right in your browser. Zero sign-ups, zero clutter, free worldwide.
          </p>

          <div className="mt-9 max-w-2xl mx-auto text-left">
            <SearchBar size="lg" />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span>Popular searches:</span>
              {quickLinks.map((item, idx) => (
                <span key={item.slug} className="inline-flex items-center gap-3">
                  <Link
                    to={`/tools/${item.slug}`}
                    className="text-slate-200 hover:text-blue-400 transition-colors underline decoration-slate-700 hover:decoration-blue-400 underline-offset-4"
                  >
                    {item.label}
                  </Link>
                  {idx < quickLinks.length - 1 && (
                    <span className="text-slate-700" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" aria-hidden="true" />
              Instant client-side results
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" aria-hidden="true" />
              Private by design
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-blue-400" aria-hidden="true" />
              {TOOL_COUNT} free tools live today
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Popular Tools */}
        <section className="pt-16 sm:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Popular Tools
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-400">
                The most-used SmartKit utilities trusted for daily calculations and tasks.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              <span>View all tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Browse by Categories */}
        <section className="pt-16 sm:pt-24">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Browse by Categories
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-400">
              Explore specialized toolkits organized by what you want to accomplish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const count = getToolsByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group rounded-2xl bg-[#0b1224] border border-slate-800/85 p-6 flex flex-col justify-between electric-glow-hover"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#101c38] border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:border-blue-400/50 transition-colors mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-blue-200 transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-blue-400 transition-colors tabular-nums">
                    <span>
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recently Added Tools */}
        <section className="pt-16 sm:pt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Recently Added Tools
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-400">
                Our newest additions engineered with mobile precision and one-click export.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              <span>Browse directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Featured Tools Spotlight */}
        <section className="pt-16 sm:pt-24">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Featured Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-400">
              High-utility essentials built with deep customization and zero external APIs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="group rounded-3xl bg-gradient-to-br from-[#0d1730] to-[#090f20] border border-slate-800/90 p-7 sm:p-8 flex flex-col justify-between electric-glow-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600/15 border border-blue-500/35 flex items-center justify-center text-blue-400">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-slate-400">
                        {tool.categoryLabel}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      {tool.longDescription}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                    <span>Open {tool.shortName}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Platform Principles */}
        <section className="pt-16 sm:pt-24">
          <div className="rounded-3xl bg-[#091021] border border-slate-800/85 p-8 sm:p-12">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Built to stay fast, honest, and private
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
                Every SmartKit tool executes strictly in your browser so your text, numbers, and generated passwords never leave your device.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <ShieldCheck className="w-6 h-6 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-semibold text-white">Local tool processing</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  No accounts required and no tool-input uploads. Values you enter stay in browser memory; see our Privacy Policy for hosting and font details.
                </p>
              </div>
              <div>
                <Zap className="w-6 h-6 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-semibold text-white">Instant accuracy</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Real-time updates as you type with clear validation and one-click copy, reset, or export actions.
                </p>
              </div>
              <div>
                <Smartphone className="w-6 h-6 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-semibold text-white">Ready on every screen</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Carefully tuned responsive layouts and large touch targets across phones, tablets, and desktops.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
