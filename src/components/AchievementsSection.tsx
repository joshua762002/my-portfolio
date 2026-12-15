import { useEffect, useState } from 'react';
import { Award, Calendar, Image as ImageIcon, Layers, MapPin, X } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolio';
import Reveal from './Reveal';

export default function AchievementsSection() {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selectedAchievement) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAchievement(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedAchievement]);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
              05 · Recognition
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Achievements
            </h2>
          </div>
        </Reveal>

        <div className="space-y-6">
          {ACHIEVEMENTS.map((item) => {
            const hasImage = Boolean(item.image);
            return (
              <Reveal key={item.id}>
                <div
                  role={hasImage ? 'button' : undefined}
                  tabIndex={hasImage ? 0 : undefined}
                  aria-label={hasImage ? `View photo for ${item.title}` : undefined}
                  onClick={() => hasImage && setSelectedAchievement(item)}
                  onKeyDown={(e) => {
                    if (hasImage && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedAchievement(item);
                    }
                  }}
                  className={`group relative rounded-2xl p-[1px] bg-gradient-to-r from-red-800/30 via-rose-800/30 to-amber-800/20 dark:from-red-500/45 dark:via-rose-500/45 dark:to-orange-500/35 shadow-[0_14px_35px_-22px_rgba(120,30,45,0.2)] dark:shadow-[0_20px_60px_-24px_rgba(239,68,68,0.38)] transition-all ${
                    hasImage
                      ? 'cursor-pointer hover:from-red-700/55 hover:via-rose-700/55 hover:to-amber-700/45 dark:hover:from-red-500/75 dark:hover:via-rose-500/75 dark:hover:to-orange-500/65 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700'
                      : ''
                  }`}
                >
                  <div className="rounded-[15px] bg-[#F8F4F2]/95 dark:bg-[#0D080A]/95 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 dark:bg-red-500/15 border border-red-500/25 dark:border-red-400/30 text-xs font-mono text-red-700 dark:text-red-300">
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verified Milestone</span>
                        </span>

                        {hasImage && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/25 dark:border-rose-400/35 text-xs font-mono text-rose-700 dark:text-rose-200 group-hover:bg-rose-500/20 dark:group-hover:bg-rose-500/25 transition-colors">
                            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Click to View Photo</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-200 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                        {item.recognition}
                      </p>
                    </div>

                    <div className="lg:col-span-4 space-y-3 rounded-xl bg-[#EFE9E6] dark:bg-white/[0.03] border border-stone-300/70 dark:border-white/[0.08] p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <Layers className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                            Project
                          </div>
                          <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                            {item.project}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-200 dark:border-white/[0.06] flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                            Event Venue
                          </div>
                          <div className="text-sm font-medium text-zinc-800 dark:text-slate-200">
                            {item.venue}
                          </div>
                        </div>
                      </div>

                      {item.date && (
                        <div className="pt-3 border-t border-zinc-200 dark:border-white/[0.06] flex items-start gap-3">
                          <Calendar className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
                          <div>
                            <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                              Date
                            </div>
                            <div className="text-sm font-medium text-zinc-800 dark:text-slate-200 font-mono">
                              {item.date}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Achievement Photo Modal */}
      {selectedAchievement?.image && (
        <div
          className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 dark:bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedAchievement(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
        >
          <div
            className="animate-modal-pro w-full max-w-3xl rounded-2xl bg-[#F8F4F2] dark:bg-[#10090C] border border-stone-300 dark:border-red-400/35 shadow-[0_25px_75px_-15px_rgba(120,30,45,0.32)] dark:shadow-[0_25px_75px_-15px_rgba(239,68,68,0.45)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.02]">
              <div>
                <h3
                  id="achievement-modal-title"
                  className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white"
                >
                  {selectedAchievement.title} — {selectedAchievement.project}
                </h3>
                <p className="text-xs font-mono text-zinc-500 dark:text-slate-400">
                  {selectedAchievement.venue}
                  {selectedAchievement.date ? ` · ${selectedAchievement.date}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Close achievement photo"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-200/70 hover:bg-zinc-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-zinc-300 dark:border-white/10 text-xs text-zinc-800 dark:text-slate-200 cursor-pointer shrink-0"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-zinc-100 dark:bg-[#070507] flex flex-col items-center">
              <img
                src={selectedAchievement.image}
                alt={`${selectedAchievement.title} — ${selectedAchievement.project}`}
                className="max-h-[72vh] w-auto rounded-xl border border-zinc-300 dark:border-white/10 object-contain"
              />
              <p className="mt-4 text-xs sm:text-sm text-zinc-700 dark:text-slate-300 text-center">
                {selectedAchievement.recognition}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
