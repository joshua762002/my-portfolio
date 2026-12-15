import { BookOpen, Code2, Globe, Headphones, Network } from 'lucide-react';
import { INTEREST_AREAS, TECHNICAL_SKILLS } from '../data/portfolio';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';
import TechIcon from './TechIcon';

const INTEREST_ICONS = [Globe, Network, Headphones, Code2];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                02 · Capabilities
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Technical Skills
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 dark:border-red-400/30 text-xs font-mono text-red-700 dark:text-red-300">
                <span>Programming Proficiency:</span>
                <span className="font-semibold text-zinc-900 dark:text-white">INTERMEDIATE</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 dark:border-rose-400/30 text-xs font-mono text-rose-700 dark:text-rose-200">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 dark:bg-rose-400" />
                <span>Still Learning</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Technology Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECHNICAL_SKILLS.map((skill, idx) => (
            <Reveal key={skill.id} delayMs={idx * 55} variant="scale">
              <SpotlightCard className="group rounded-2xl p-5 h-full">
                <div className="flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-zinc-900/[0.04] dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 group-hover:border-red-400/55 flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                      <TechIcon id={skill.id} className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 dark:border-red-400/25 text-red-700 dark:text-red-300">
                      {skill.level}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">{skill.category}</p>
                  </div>

                  {/* Honest Intermediate Visual Indicator */}
                  <div className="mt-4 pt-3 border-t border-zinc-200/80 dark:border-white/[0.06]">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-slate-400 mb-1.5">
                      <span>Level</span>
                      <span className="text-zinc-800 dark:text-slate-200">{skill.level}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        style={{ transitionDelay: `${idx * 65 + 180}ms` }}
                        className="skill-bar-fill h-full w-3/5 rounded-full bg-gradient-to-r from-red-700 to-rose-600 dark:from-red-500 dark:to-rose-500 group-hover:w-[68%]"
                      />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}

          {/* 8th Grid Card: Still Learning */}
          <Reveal delayMs={TECHNICAL_SKILLS.length * 55} variant="scale">
            <SpotlightCard className="group rounded-2xl p-5 h-full border-dashed border-red-400/45 dark:border-red-400/35">
              <div className="flex flex-col justify-between h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-400/30 group-hover:border-red-500/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <BookOpen className="w-5 h-5 text-red-600 dark:text-red-300" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 dark:border-rose-400/25 text-rose-700 dark:text-rose-200">
                    Continuous
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors">
                    Still Learning
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-slate-400 mt-1 leading-relaxed">
                    Continuously practicing Web Development, Networking, and IT Support to grow every day.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-red-600 dark:text-red-300">
                  <span>Status</span>
                  <span>Always Improving</span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Areas of Interest */}
        <Reveal>
          <div className="space-y-5">
            <h3 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-white">
              Areas of Interest
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INTEREST_AREAS.map((area, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <SpotlightCard key={area.title} className="rounded-xl p-5">
                    <div className="space-y-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-500/15 to-rose-500/15 border border-red-400/25 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-red-600 dark:text-red-300" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
                          {area.title}
                        </h4>
                        <p className="mt-1.5 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
