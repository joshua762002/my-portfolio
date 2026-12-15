import { ArrowUpRight, Award, FolderPlus, Github, MapPin, Navigation } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  UPCOMING_PROJECT_SLOTS,
  type ProjectItem,
} from '../data/portfolio';
import Reveal from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
              03 · Featured Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              My Projects
            </h2>
          </div>
        </Reveal>

        {/* Featured Project: CommutAI */}
        {FEATURED_PROJECTS.map((project) => (
          <Reveal key={project.id}>
            <article className="glass-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Large Project Thumbnail Placeholder */}
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] bg-gradient-to-br from-[#0E1424] via-[#0B0E18] to-[#17112B] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-blue-500/20 blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-12 w-56 h-56 rounded-full bg-violet-500/20 blur-[90px]"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-[11px] font-mono text-blue-200">
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Featured Project</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Thumbnail Preview
                  </span>
                </div>

                {/* Clean Abstract CommutAI Concept Visual */}
                <div className="relative my-6 rounded-xl bg-[#070910]/85 border border-white/10 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold tracking-tight text-white">
                      {project.title}
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/35 text-violet-200">
                      DICT Startup Top 20
                    </span>
                  </div>

                  {/* Stylized Route Nodes */}
                  <svg
                    viewBox="0 0 320 76"
                    className="w-full h-16"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M16 52 C 76 52, 92 20, 156 26 C 210 31, 240 16, 304 20"
                      fill="none"
                      stroke="url(#routeGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 52 C 84 62, 128 60, 188 46 C 234 36, 266 50, 304 48"
                      fill="none"
                      stroke="rgba(148,163,184,0.28)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle cx="16" cy="52" r="5" fill="#3B82F6" />
                    <circle cx="156" cy="26" r="4.5" fill="#60A5FA" />
                    <circle cx="304" cy="20" r="5" fill="#8B5CF6" />
                  </svg>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-white/[0.06]">
                    <span>Commuting Innovation Concept</span>
                    <span className="text-slate-300">BukSU Venue</span>
                  </div>
                </div>

                <div className="relative flex items-center gap-2 text-xs text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0" aria-hidden="true" />
                  <span>{project.venue}</span>
                </div>
              </div>

              {/* Project Narrative & Actions */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-xs font-medium text-violet-200">
                    <Award className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
                    <span>DICT Startup Top 20</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-blue-300">{project.tagline}</p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-400 bg-white/[0.03] border border-white/[0.07] rounded-xl p-3.5">
                    {project.achievement}
                  </p>

                  {/* Technology tags rendered ONLY when verified */}
                  {project.verifiedTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.verifiedTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-400 hover:to-violet-400 text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_-8px_rgba(59,130,246,0.75)] transition-all cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {/* GitHub repository button rendered ONLY when an actual repoUrl is provided */}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-slate-100 text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        {/* Future Project Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {UPCOMING_PROJECT_SLOTS.map((slot, idx) => (
            <Reveal key={slot.id} delayMs={idx * 80}>
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.015] hover:border-blue-400/35 p-6 sm:p-7 flex flex-col justify-between min-h-[190px] transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {slot.slotLabel}
                  </span>
                  <FolderPlus className="w-4 h-4 text-slate-500" aria-hidden="true" />
                </div>

                <div className="mt-4 space-y-2">
                  <h3 className="text-lg font-semibold text-slate-200">
                    {slot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {slot.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
