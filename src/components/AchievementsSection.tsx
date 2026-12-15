import { useEffect, useState } from 'react';
import { Award, Image as ImageIcon, Layers, MapPin, X } from 'lucide-react';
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
    <section id="achievements" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
              05 · Recognition
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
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
                  className={`group relative rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/45 via-violet-500/45 to-sky-500/35 shadow-[0_20px_60px_-24px_rgba(139,92,246,0.35)] transition-all ${
                    hasImage
                      ? 'cursor-pointer hover:from-blue-400/75 hover:via-violet-400/75 hover:to-sky-400/65 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400'
                      : ''
                  }`}
                >
                  <div className="rounded-[15px] bg-[#0B0E16]/95 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-xs font-mono text-blue-300">
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verified Milestone</span>
                        </span>

                        {hasImage && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-xs font-mono text-violet-200 group-hover:bg-violet-500/25 transition-colors">
                            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Click to View Photo</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-blue-200 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.recognition}
                      </p>
                    </div>

                    <div className="lg:col-span-4 space-y-3 rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <Layers className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="text-[11px] font-mono uppercase text-slate-400">
                            Project
                          </div>
                          <div className="text-sm font-semibold text-white">
                            {item.project}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="text-[11px] font-mono uppercase text-slate-400">
                            Event Venue
                          </div>
                          <div className="text-sm font-medium text-slate-200">
                            {item.venue}
                          </div>
                        </div>
                      </div>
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedAchievement(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#0D1018] border border-blue-400/30 shadow-[0_25px_75px_-15px_rgba(59,130,246,0.4)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div>
                <h3
                  id="achievement-modal-title"
                  className="text-base sm:text-lg font-bold text-white"
                >
                  {selectedAchievement.title} — {selectedAchievement.project}
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  {selectedAchievement.venue}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Close achievement photo"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs text-slate-200 cursor-pointer shrink-0"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#070910] flex flex-col items-center">
              <img
                src={selectedAchievement.image}
                alt={`${selectedAchievement.title} — ${selectedAchievement.project}`}
                className="max-h-[72vh] w-auto rounded-xl border border-white/10 object-contain"
              />
              <p className="mt-4 text-xs sm:text-sm text-slate-300 text-center">
                {selectedAchievement.recognition}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
