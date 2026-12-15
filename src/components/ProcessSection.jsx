import { useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolio';

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#E2C799]">
            Design Process
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#F4F4F5]">
            From messy ambiguity to{' '}
            <span className="font-serif italic font-normal text-[#E2C799]">
              shipped clarity
            </span>
            .
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9898A3] leading-relaxed">
            Good product design balances rigor with intuition. Every engagement follows a transparent four-phase cadence tailored to your team&apos;s pace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`text-left rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#16161C] border-[#E2C799]/40 shadow-[0_16px_40px_-20px_rgba(226,199,153,0.22)]'
                    : 'bg-[#101014] border-white/[0.07] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-mono text-xs px-2.5 py-1 rounded-full border ${
                      isActive
                        ? 'bg-[#E2C799]/15 border-[#E2C799]/40 text-[#E2C799]'
                        : 'bg-white/[0.03] border-white/10 text-[#9898A3]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isActive ? 'bg-[#E2C799]' : 'bg-white/15'
                    }`}
                  />
                </div>

                <h3 className="text-lg font-medium text-[#F4F4F5]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#9898A3] leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {item.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#C8C8D2]"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
