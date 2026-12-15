import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEVELOPER, NAV_ITEMS } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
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
          ? 'bg-[#070507]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-[#070507]/40 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg overflow-hidden border border-red-500/40 bg-[#120B0E] group-hover:border-rose-400/75 transition-colors">
            <img
              src={DEVELOPER.avatar}
              alt={DEVELOPER.name}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-50">
              {DEVELOPER.name}
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:block">
              NBSC · IT Student
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.08] p-1"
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
                    ? 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-white border border-red-400/40 shadow-[0_0_20px_-6px_rgba(239,68,68,0.65)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Button */}
        <div className="flex items-center gap-2.5">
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
            className="lg:hidden p-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 hover:border-red-400/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E080B]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-red-500/15 text-red-300 border border-red-500/35'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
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
