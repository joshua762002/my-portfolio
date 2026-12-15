import { useEffect } from 'react';
import { Award, ExternalLink, Github, MapPin, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="animate-modal-pro w-full max-w-2xl rounded-2xl bg-[#F8F4F2] dark:bg-[#10090C] border border-stone-300 dark:border-red-400/30 shadow-[0_25px_70px_-15px_rgba(120,30,45,0.28)] dark:shadow-[0_25px_70px_-15px_rgba(239,68,68,0.38)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.02]">
          <span className="text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-300">
            Featured Project Details
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-200/70 hover:bg-zinc-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-zinc-300 dark:border-white/10 text-xs text-zinc-800 dark:text-slate-200 cursor-pointer"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-red-600 dark:text-red-300">{project.tagline}</p>
          </div>

          <p className="text-sm sm:text-base text-zinc-700 dark:text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="rounded-xl bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-400/25 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-300">
              <Award className="w-4 h-4" />
              <span>Recognition</span>
            </div>
            <p className="text-sm text-zinc-900 dark:text-slate-100">{project.achievement}</p>
            <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
              <span>Event Venue: {project.venue}</span>
            </div>
          </div>

          {project.verifiedTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.verifiedTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-800 dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {(project.repoUrl || project.liveUrl) ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-white/[0.06] hover:bg-zinc-200 dark:hover:bg-white/[0.1] border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white text-xs font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          ) : (
            <p className="text-xs font-mono text-zinc-500 dark:text-slate-400 pt-2 border-t border-zinc-200 dark:border-white/[0.06]">
              Repository and live demo links can be attached in src/data/portfolio.ts when published.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
