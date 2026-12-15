import { useEffect, useState } from 'react';
import { ArrowDownRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';

export default function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(DEVELOPER.typingTitles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayedText(DEVELOPER.typingTitles[0]);
      return undefined;
    }

    const currentPhrase = DEVELOPER.typingTitles[phraseIndex];

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentPhrase.slice(0, displayedText.length + 1);
          setDisplayedText(next);
          if (next === currentPhrase) {
            window.setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          const next = currentPhrase.slice(0, Math.max(0, displayedText.length - 1));
          setDisplayedText(next);
          if (next.length === 0) {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % DEVELOPER.typingTitles.length);
          }
        }
      },
      isDeleting ? 42 : 78
    );

    return () => window.clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Ambient Crimson & Ruby Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-red-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[460px] h-[460px] rounded-full bg-rose-500/15 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-red-400/30 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse-soft" />
              <span>{DEVELOPER.school} · {DEVELOPER.country}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.08] text-white">
                Hi, I&apos;m{' '}
                <span className="text-gradient-accent">{DEVELOPER.name}</span>
              </h1>

              {/* Professional title + animated typing effect */}
              <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-medium text-slate-200">
                <Terminal className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                <span className="font-mono text-red-300" aria-live="polite">
                  {displayedText}
                  <span className="inline-block w-[2px] h-5 ml-1 bg-rose-400 align-middle animate-caret" />
                </span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-slate-400">
                {DEVELOPER.titleLine}
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {DEVELOPER.heroDescription}
            </p>

            {/* CTAs + Social Icons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-crimson-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-sm font-semibold shadow-[0_0_32px_-8px_rgba(239,68,68,0.8)] transition-all"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-red-400/55 text-sm font-medium text-slate-100 transition-all"
              >
                <Mail className="w-4 h-4 text-red-400" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2 ml-0 sm:ml-1">
                <a
                  href={DEVELOPER.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="w-11 h-11 rounded-full bg-white/[0.04] hover:bg-red-500/15 border border-white/10 hover:border-red-400/55 flex items-center justify-center text-slate-300 hover:text-red-300 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={DEVELOPER.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="w-11 h-11 rounded-full bg-white/[0.04] hover:bg-rose-500/15 border border-white/10 hover:border-rose-400/55 flex items-center justify-center text-slate-300 hover:text-rose-300 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Large Profile Portrait Card */}
          <div className="lg:col-span-5">
            <div className="conic-crimson-ring group relative rounded-2xl p-[1.5px] bg-[#160D11] shadow-[0_25px_70px_-20px_rgba(239,68,68,0.4)]">
              <div className="relative z-10 rounded-[14px] bg-[#0D080A] p-4 sm:p-5 space-y-4">
                <div className="relative w-full aspect-[4/4.3] rounded-xl overflow-hidden border border-white/10 bg-[#160D11]">
                  <img
                    src={DEVELOPER.avatar}
                    alt={`${DEVELOPER.name} — portrait`}
                    className="w-full h-full object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070507]/95 via-[#070507]/55 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-base sm:text-lg font-semibold text-white">
                        {DEVELOPER.name}
                      </div>
                      <div className="text-xs font-mono text-red-300">
                        IT Student · NBSC
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-red-500/20 border border-red-400/40 text-red-200 backdrop-blur-md">
                      2023–2027
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-white">Web Dev</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">Focus</div>
                  </div>
                  <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-white">Networking</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">Interest</div>
                  </div>
                  <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] py-2.5 px-2">
                    <div className="text-xs font-semibold text-white">IT Support</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">Interest</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
