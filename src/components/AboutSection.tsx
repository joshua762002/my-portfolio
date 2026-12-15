import { Compass, Cpu, GraduationCap, Target } from 'lucide-react';
import { ABOUT_PARAGRAPHS, DEVELOPER } from '../data/portfolio';
import Reveal from './Reveal';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Current Institution',
    value: DEVELOPER.school,
    accent: 'text-red-600 dark:text-red-400',
  },
  {
    icon: Target,
    label: 'Career Goal',
    value: 'Web Developer with strong Networking & IT Support skills',
    accent: 'text-rose-600 dark:text-rose-400',
  },
  {
    icon: Cpu,
    label: 'Core Focus',
    value: 'Building websites & exploring how systems work',
    accent: 'text-red-500 dark:text-red-300',
  },
  {
    icon: Compass,
    label: 'Guiding Belief',
    value: 'Dedication, continuous learning, and facing challenges',
    accent: 'text-orange-600 dark:text-orange-400',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
              01 · Introduction
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              About Me
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7" variant="left">
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-zinc-700 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Visual Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delayMs={idx * 70} variant="right">
                  <div className="glass-card rounded-xl p-4 sm:p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 dark:bg-white/[0.04] border border-red-500/15 dark:border-white/10 flex items-center justify-center shrink-0">
                      <Icon className={`w-5 h-5 ${item.accent}`} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-1 text-sm font-medium text-zinc-900 dark:text-slate-100 leading-snug">
                        {item.value}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
