import { ArrowDownRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Subtle Ambient Editorial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[440px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(226,199,153,0.32) 0%, rgba(169,184,232,0.12) 48%, rgba(9,9,11,0) 75%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Eyebrow */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono text-[#D4D4DA]">
            <Sparkles className="w-3.5 h-3.5 text-[#E2C799]" />
            <span>{PROFILE.role}</span>
          </span>
          <span className="text-xs font-mono text-[#9898A3]">
            {PROFILE.location}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
              Crafting calm,{' '}
              <span className="font-serif italic font-normal text-[#E2C799] tracking-[-0.01em]">
                high-leverage
              </span>{' '}
              digital products people trust.
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#A1A1AC] leading-relaxed font-normal">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E2C799] hover:bg-[#ecd7b2] text-[#09090B] text-sm font-semibold transition-all shadow-[0_0_30px_-8px_rgba(226,199,153,0.45)]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141418] hover:bg-[#1B1B21] border border-white/10 hover:border-white/20 text-sm font-medium text-[#F4F4F5] transition-colors"
              >
                <span>Book an Intro Call</span>
                <ArrowUpRight className="w-4 h-4 text-[#9898A3]" />
              </a>
            </div>
          </div>

          {/* Right Editorial Craft Card */}
          <div className="lg:col-span-4">
            <div className="card-surface rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9898A3]">
                  Design Practice
                </span>
                <Layers className="w-4 h-4 text-[#E2C799]" />
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Product Strategy & 0→1 UX', tag: 'Core' },
                  { label: 'Design Systems & Tokens', tag: 'Systems' },
                  { label: 'Interactive Prototyping', tag: 'Craft' },
                ].map((focus) => (
                  <div
                    key={focus.label}
                    className="flex items-center justify-between py-2 border-b border-white/[0.06] last:border-b-0"
                  >
                    <span className="text-sm text-[#E4E4E9]">{focus.label}</span>
                    <span className="text-[11px] font-mono text-[#E2C799]/90 bg-[#E2C799]/10 px-2 py-0.5 rounded">
                      {focus.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-[#9898A3]">
                <span>Currently booking</span>
                <span className="font-mono text-[#F4F4F5]">Q1 / Q2 Projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4">
              <span className="font-serif italic text-3xl sm:text-4xl text-[#F4F4F5]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[#9898A3] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
