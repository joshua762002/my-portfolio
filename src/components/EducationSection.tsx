import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';
import Reveal from './Reveal';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
              06 · Academic Journey
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Education
            </h2>
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 space-y-6">
          {/* Vertical Gradient Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-500 via-violet-500/70 to-slate-800"
          />

          {EDUCATION_TIMELINE.map((item, idx) => (
            <Reveal key={item.school} delayMs={idx * 75}>
              <div className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[26px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                    item.current
                      ? 'bg-blue-400 border-blue-200 shadow-[0_0_16px_rgba(59,130,246,0.9)]'
                      : 'bg-[#0D1018] border-violet-400/70'
                  }`}
                />

                <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap
                        className={`w-5 h-5 ${
                          item.current ? 'text-blue-400' : 'text-violet-400'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-blue-300">
                        {item.level}
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-semibold text-white">
                        {item.school}
                      </h3>
                      {item.status && (
                        <p className="mt-1 text-xs sm:text-sm text-slate-300">
                          {item.status}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/35 text-[11px] font-mono text-blue-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-soft" />
                        <span>Current</span>
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300">
                      {item.period}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
