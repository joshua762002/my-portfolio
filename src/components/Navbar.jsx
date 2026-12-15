import { useState, useEffect } from 'react';
import { Check, Copy, Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090B]/85 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <span className="w-9 h-9 rounded-lg bg-[#141418] border border-white/10 group-hover:border-[#E2C799]/50 flex items-center justify-center font-serif italic text-lg text-[#F4F4F5] transition-colors">
            J.
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-medium tracking-tight text-[#F4F4F5]">
              {PROFILE.name}
            </span>
            <span className="text-[11px] font-mono text-[#9898A3]">
              {PROFILE.role}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 bg-[#121216]/90 border border-white/[0.07] rounded-full px-2 py-1.5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-[#9898A3] hover:text-[#F4F4F5] hover:bg-white/[0.05] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/[0.07] border border-emerald-400/20 text-[11px] text-emerald-300/90 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            {PROFILE.availability}
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-[#16161B] hover:bg-[#1E1E24] border border-white/10 hover:border-[#E2C799]/40 text-[#F4F4F5] transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E2C799]" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#9898A3]" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#E2C799] hover:bg-[#ebd4ab] text-[#09090B] transition-colors"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-lg bg-[#16161B] border border-white/10 text-[#F4F4F5]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0E0E12]/95 backdrop-blur-xl border-b border-white/[0.08] px-5 py-5 space-y-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#D4D4DA] hover:text-[#F4F4F5] hover:bg-white/[0.04]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-[#18181D] border border-white/10 text-[#F4F4F5]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#E2C799]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : PROFILE.email}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
