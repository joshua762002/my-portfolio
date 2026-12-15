import { useEffect, useState } from 'react';
import { ArrowDownRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';
import Reveal from './Reveal';

export default function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % DEVELOPER.typingTitles.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Ambient Glows (ultra-soft in light mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-rose-400/[0.05] dark:bg-red-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[460px] h-[460px] rounded-full bg-red-400/[0.05] dark:bg-rose-500/15 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div
              style={{ animationDelay: '60ms' }}
              className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8F4F2] dark:bg-white/[0.04] border border-stone-300/80 dark:border-red-400/30 text-xs font-mono text-stone-700 dark:text-slate-300 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-red-700 dark:bg-red-400" />
              <span>{DEVELOPER.school} · {DEVELOPER.country}</span>
            </div>

            <div style={{ animationDelay: '140ms' }} className="hero-stagger space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.08] text-[#241B1E] dark:text-white">
                Hi, I&apos;m{' '}
                <span className="text-gradient-accent">{DEVELOPER.name}</span>
              </h1>

              {/* Professional title with smooth fade transition */}
              <div className="flex flex-wrap items-center gap-2.5 text-lg sm:text-xl font-medium text-stone-800 dark:text-slate-200 min-h-[1.85rem]">
                <Terminal className="w-5 h-5 text-red-700 dark:text-red-400 shrink-0" aria-hidden="true" />
                <span
                  key={phraseIndex}
                  className="animate-role-fade font-mono text-red-800 dark:text-red-300"
                  aria-live="polite"
                >
                  {DEVELOPER.typingTitles[phraseIndex]}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-slate-400">
                {DEVELOPER.titleLine}
              </p>
            </div>

            <p
              style={{ animationDelay: '220ms' }}
              className="hero-stagger max-w-2xl text-base sm:text-lg text-stone-700 dark:text-slate-300 leading-relaxed"
            >
              {DEVELOPER.heroDescription}
            </p>

            {/* CTAs + Social Icons */}
            <div
              style={{ animationDelay: '300ms' }}
              className="hero-stagger pt-2 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-crimson-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-red-700 to-rose-700 hover:from-red-600 hover:to-rose-600 dark:from-red-600 dark:to-rose-600 dark:hover:from-red-500 dark:hover:to-rose-500 text-white text-sm font-semibold shadow-[0_10px_24px_-10px_rgba(153,27,27,0.45)] dark:shadow-[0_0_32px_-8px_rgba(239,68,68,0.8)] transition-all"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F8F4F2] dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-stone-300 dark:border-white/10 hover:border-red-700/40 dark:hover:border-red-400/55 text-sm font-medium text-stone-800 dark:text-slate-100 transition-all shadow-xs"
              >
                <Mail className="w-4 h-4 text-red-700 dark:text-red-400" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2 ml-0 sm:ml-1">
                <a
                  href={DEVELOPER.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="w-11 h-11 rounded-full bg-[#F8F4F2] dark:bg-white/[0.04] hover:bg-[#EFE7E4] dark:hover:bg-red-500/15 border border-stone-300 dark:border-white/10 hover:border-red-700/40 dark:hover:border-red-400/55 flex items-center justify-center text-stone-700 dark:text-slate-300 hover:text-red-800 dark:hover:text-red-300 transition-all shadow-xs"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={DEVELOPER.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="w-11 h-11 rounded-full bg-[#F8F4F2] dark:bg-white/[0.04] hover:bg-[#EFE7E4] dark:hover:bg-rose-500/15 border border-stone-300 dark:border-white/10 hover:border-rose-700/40 dark:hover:border-rose-400/55 flex items-center justify-center text-stone-700 dark:text-slate-300 hover:text-rose-800 dark:hover:text-rose-300 transition-all shadow-xs"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Large Profile Portrait Card */}
          <div style={{ animationDelay: '200ms' }} className="lg:col-span-5 hero-stagger">
            <div className="animate-float-gentle conic-crimson-ring group relative rounded-2xl p-[1.5px] bg-stone-300 dark:bg-[#160D11] shadow-[0_22px_50px_-22px_rgba(120,30,45,0.2)] dark:shadow-[0_25px_70px_-20px_rgba(239,68,68,0.4)]">
              <div className="relative z-10 rounded-[14px] bg-[#F8F4F2] dark:bg-[#0D080A] p-4 sm:p-5 space-y-4">
                <div className="relative w-full aspect-[4/4.3] rounded-xl overflow-hidden border border-stone-300/80 dark:border-white/10 bg-[#EAE2DF] dark:bg-[#160D11]">
                  <img
                    src={DEVELOPER.avatar}
                    alt={`${DEVELOPER.name} — portrait`}
                    className="w-full h-full object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent dark:from-[#070507]/95 dark:via-[#070507]/55"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-base sm:text-lg font-semibold text-white">
                        {DEVELOPER.name}
                      </div>
                      <div className="text-xs font-mono text-red-200 dark:text-red-300">
                        IT Student · NBSC
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-red-500/25 border border-red-400/45 text-red-100 backdrop-blur-md">
                      2023–2027
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="rounded-lg bg-[#EFE9E6] dark:bg-white/[0.03] border border-stone-300/60 dark:border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-stone-900 dark:text-white">Web Dev</div>
                    <div className="text-[10px] font-mono text-stone-500 dark:text-slate-400 mt-0.5">Focus</div>
                  </div>
                  <div className="rounded-lg bg-[#EFE9E6] dark:bg-white/[0.03] border border-stone-300/60 dark:border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-stone-900 dark:text-white">Networking</div>
                    <div className="text-[10px] font-mono text-stone-500 dark:text-slate-400 mt-0.5">Interest</div>
                  </div>
                  <div className="rounded-lg bg-[#EFE9E6] dark:bg-white/[0.03] border border-stone-300/60 dark:border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-stone-900 dark:text-white">IT Support</div>
                    <div className="text-[10px] font-mono text-stone-500 dark:text-slate-400 mt-0.5">Interest</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
