import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

export default function CaseStudyModal({ study, allStudies, onClose, onSelectStudy }) {
  useEffect(() => {
    if (!study) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const currentIndex = allStudies.findIndex((item) => item.id === study.id);
  const prevStudy = allStudies[(currentIndex - 1 + allStudies.length) % allStudies.length];
  const nextStudy = allStudies[(currentIndex + 1) % allStudies.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="animate-modal-enter relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0F0F13] border border-white/[0.1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#0F0F13]/90 backdrop-blur-xl border-b border-white/[0.07]">
          <div className="flex items-center gap-3 text-xs font-mono text-[#9898A3]">
            <span className="text-[#E2C799]">{study.number}</span>
            <span>/</span>
            <span>{study.client}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{study.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181E] hover:bg-[#22222A] border border-white/10 text-xs text-[#F4F4F5] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Header */}
          <div>
            <h2
              id="case-study-title"
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F4F4F5]"
            >
              {study.title}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#A8A8B3]">
              {study.subtitle}
            </p>
          </div>

          {/* Interactive Preview */}
          <ProjectPreview type={study.previewType} />

          {/* Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-5 rounded-xl bg-[#15151A] border border-white/[0.06]">
            <div>
              <div className="text-[11px] font-mono uppercase text-[#9898A3]">Role</div>
              <div className="mt-1 text-sm text-[#F4F4F5]">{study.role}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#9898A3]">Timeline</div>
              <div className="mt-1 text-sm text-[#F4F4F5]">{study.timeline}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#9898A3]">Client</div>
              <div className="mt-1 text-sm text-[#F4F4F5]">{study.client}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#9898A3]">Discipline</div>
              <div className="mt-1 text-sm text-[#F4F4F5]">{study.category}</div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-[#15151A] border border-[#E2C799]/20 p-4"
              >
                <div className="font-serif italic text-3xl text-[#E2C799]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-[#B8B8C2]">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Case Narrative */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#E2C799]">
                01 · Context &amp; Overview
              </div>
              <p className="text-sm text-[#B8B8C2] leading-relaxed">
                {study.overview}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#E2C799]">
                02 · Core Friction
              </div>
              <p className="text-sm text-[#B8B8C2] leading-relaxed">
                {study.problem}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-4 border-t border-white/[0.06]">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#E2C799]">
                03 · Discovery &amp; Research
              </div>
              <ul className="space-y-2.5">
                {study.research.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#B8B8C2]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E2C799] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#E2C799]">
                04 · Solution &amp; Craft
              </div>
              <ul className="space-y-2.5">
                {study.solution.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#B8B8C2]">
                    <CheckCircle2 className="w-4 h-4 text-[#E2C799] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deliverables */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#9898A3] mr-2">Deliverables:</span>
            {study.deliverables.map((del) => (
              <span
                key={del}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-[#D4D4DA]"
              >
                {del}
              </span>
            ))}
          </div>

          {/* Prev / Next Navigation */}
          <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectStudy(prevStudy)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#9898A3] hover:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Prev: {prevStudy.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectStudy(nextStudy)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#E2C799] hover:text-[#f0dcb8] transition-colors cursor-pointer"
            >
              <span>Next: {nextStudy.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
