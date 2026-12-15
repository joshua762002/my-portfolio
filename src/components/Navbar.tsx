import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { DEVELOPER, NAV_ITEMS } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F4EFEC]/90 dark:bg-[#070507]/85 backdrop-blur-xl border-b border-stone-300/70 dark:border-white/[0.08] shadow-[0_10px_30px_-15px_rgba(36,27,30,0.1)] dark:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-[#F4EFEC]/60 dark:bg-[#070507]/40 backdrop-blur-md border-b border-stone-300/40 dark:border-white/[0.04]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg overflow-hidden border border-red-500/35 dark:border-red-500/40 bg-zinc-100 dark:bg-[#120B0E] group-hover:border-rose-500/75 transition-colors">
            <img
              src={DEVELOPER.avatar}
              alt={DEVELOPER.name}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-slate-50">
              {DEVELOPER.name}
            </span>
            <span className="text-[11px] font-mono text-zinc-500 dark:text-slate-400 hidden sm:block">
              NBSC · IT Student
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#EAE2DF]/80 dark:bg-white/[0.03] border border-stone-300/70 dark:border-white/[0.08] p-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-red-500/15 to-rose-500/15 dark:from-red-500/20 dark:to-rose-500/20 text-red-700 dark:text-white border border-red-500/30 dark:border-red-400/40 shadow-[0_0_20px_-6px_rgba(239,68,68,0.45)]'
                    : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-950 dark:hover:text-slate-100 hover:bg-zinc-200/60 dark:hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#EAE2DF] hover:bg-[#E2D8D4] dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-stone-300 dark:border-white/10 hover:border-red-400/50 text-xs font-medium text-stone-800 dark:text-slate-200 transition-all cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline font-mono">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-red-600" aria-hidden="true" />
                <span className="hidden sm:inline font-mono">Dark</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            className="btn-crimson-shine hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-[0_0_24px_-6px_rgba(239,68,68,0.75)] transition-all"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-slate-200 hover:border-red-400/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F5F0ED]/95 dark:bg-[#0E080B]/95 backdrop-blur-xl border-b border-stone-300 dark:border-white/[0.08] px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-red-500/12 text-red-700 dark:text-red-300 border border-red-500/35'
                    : 'text-zinc-700 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
