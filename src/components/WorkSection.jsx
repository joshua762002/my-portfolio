import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CATEGORIES } from '../data/portfolio';
import ProjectPreview from './ProjectPreview';

export default function WorkSection({ onSelectStudy }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (study) =>
            study.category === activeCategory || study.tags.includes(activeCategory)
        );

  return (
    <section id="work" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#E2C799]">
              Selected Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#F4F4F5]">
              Case studies with{' '}
              <span className="font-serif italic font-normal text-[#E2C799]">
                measurable
              </span>{' '}
              impact.
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap gap-1.5 bg-[#111115] border border-white/[0.07] p-1.5 rounded-full self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E2C799] text-[#09090B] font-semibold'
                      : 'text-[#9898A3] hover:text-[#F4F4F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {filtered.map((study) => (
            <article
              key={study.id}
              onClick={() => onSelectStudy(study)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStudy(study);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study: ${study.title}`}
              className="group card-surface rounded-2xl p-5 sm:p-7 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C799]"
            >
              <div>
                {/* Meta row */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#E2C799]">
                      {study.number}
                    </span>
                    <span className="text-white/20">/</span>
                    <span className="text-xs font-mono text-[#9898A3]">
                      {study.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#9898A3]">
                    {study.year}
                  </span>
                </div>

                {/* Live Interactive UI Preview */}
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                  <ProjectPreview type={study.previewType} compact />
                </div>

                {/* Title & Summary */}
                <div className="mt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#F4F4F5] group-hover:text-[#E2C799] transition-colors">
                        {study.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#B8B8C2]">
                        {study.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full border border-white/10 group-hover:border-[#E2C799]/50 group-hover:bg-[#E2C799] group-hover:text-[#09090B] flex items-center justify-center text-[#9898A3] transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#9898A3] leading-relaxed">
                    {study.summary}
                  </p>
                </div>
              </div>

              {/* Outcome Metrics Footer */}
              <div className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-3 gap-3">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-serif italic text-xl sm:text-2xl text-[#F4F4F5]">
                      {metric.value}
                    </div>
                    <div className="text-[11px] text-[#9898A3] leading-tight mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
