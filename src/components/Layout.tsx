import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CATEGORIES, TOOLS } from '../data/tools';

function SmartKitLogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill="#0d1730" stroke="rgba(96,165,250,0.4)" strokeWidth="1.2" />
      <path
        d="M9 11.75L16 7.5L23 11.75V20.25L16 24.5L9 20.25V11.75Z"
        stroke="#3B82F6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 15.75L23 11.75M16 15.75L9 11.75M16 15.75V24.5"
        stroke="#93C5FD"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navItems = [
  { to: '/tools', label: 'Tools' },
  { to: '/category/calculators', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const popularLinks = TOOLS.filter((t) => t.isPopular).slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-[#050814] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-16 border-b border-slate-800/80 bg-[#050814]/88 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <SmartKitLogoMark />
            <span>SmartKit</span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-blue-500 text-white'
                      : 'border-transparent text-slate-300 hover:text-white hover:border-slate-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/tools"
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 electric-glow"
            >
              Browse Tools
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-700/80 bg-[#0b1224] text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-800 bg-[#070c1e]/98 backdrop-blur-xl px-4 py-5 shadow-2xl shadow-black/70">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-600/15 text-blue-300'
                        : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/tools"
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-3 text-sm font-medium text-white transition-colors"
              >
                Browse All Tools
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      <footer className="border-t border-slate-800/80 bg-[#040712] mt-16 sm:mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <SmartKitLogoMark />
                <span>SmartKit</span>
              </Link>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
                Fast, reliable browser-side utilities crafted for everyday calculations, writing, conversions, and productivity worldwide.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-4">Categories</h2>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <Link
                      to={`/category/${category.slug}`}
                      className="hover:text-blue-400 transition-colors"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-4">Popular Tools</h2>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {popularLinks.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="hover:text-blue-400 transition-colors"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-4">Company &amp; Legal</h2>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-blue-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-blue-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="hover:text-blue-400 transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <a href="/sitemap.xml" className="hover:text-blue-400 transition-colors">
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} SmartKit. All rights reserved.</p>
            <p>All calculations run locally in your browser. No sign-up required.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
