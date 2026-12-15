import { Quote } from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCE,
  TESTIMONIALS,
  TOOLKIT,
} from '../data/portfolio';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Capabilities + Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Capabilities & Toolkit */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#E2C799]">
                Capabilities &amp; Background
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F4F4F5]">
                Design thinking paired with{' '}
                <span className="font-serif italic font-normal text-[#E2C799]">
                  systems craft
                </span>
                .
              </h2>
              <p className="mt-4 text-sm text-[#9898A3] leading-relaxed">
                I work at the intersection of product strategy, editorial visual craft, and frontend feasibility—ensuring ideas survive handoff intact.
              </p>
            </div>

            <div className="space-y-5">
              {CAPABILITIES.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl bg-[#111115] border border-white/[0.07] p-5"
                >
                  <h3 className="text-sm font-semibold text-[#F4F4F5] mb-3">
                    {group.title}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs sm:text-sm text-[#9898A3] flex items-center gap-2.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#E2C799]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Toolkit */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#9898A3] mb-3">
                Daily Toolkit
              </div>
              <div className="flex flex-wrap gap-2">
                {TOOLKIT.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full bg-[#141418] border border-white/[0.08] text-xs font-mono text-[#D4D4DA]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#101014] border border-white/[0.07] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                <h3 className="text-lg font-medium text-[#F4F4F5]">
                  Experience
                </h3>
                <span className="text-xs font-mono text-[#9898A3]">
                  2020 — Present
                </span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.period}
                    className="py-6 first:pt-6 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <div className="text-xs font-mono text-[#E2C799]">
                        {item.period}
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#F4F4F5]">
                        {item.company}
                      </div>
                    </div>
                    <div className="sm:col-span-8">
                      <div className="text-base font-medium text-[#F4F4F5]">
                        {item.role}
                      </div>
                      <p className="mt-1.5 text-sm text-[#9898A3] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {TESTIMONIALS.map((note) => (
                <blockquote
                  key={note.author}
                  className="rounded-2xl bg-[#111115] border border-white/[0.07] p-5 flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-4 h-4 text-[#E2C799]/70 mb-3" />
                    <p className="text-xs sm:text-[13px] text-[#D4D4DA] leading-relaxed">
                      &ldquo;{note.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-4 pt-3 border-t border-white/[0.06]">
                    <div className="text-xs font-medium text-[#F4F4F5]">
                      {note.author}
                    </div>
                    <div className="text-[11px] text-[#9898A3]">{note.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
