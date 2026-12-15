import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#060406] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-400">
        <div className="space-y-1">
          <div className="text-sm font-medium text-slate-200">
            Designed &amp; Developed by {DEVELOPER.name}
          </div>
          <div>
            © {year} {DEVELOPER.name}. All rights reserved.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={DEVELOPER.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-red-300 transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={DEVELOPER.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-rose-300 transition-colors"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${DEVELOPER.email}`}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-red-300 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-red-500/15 border border-white/10 hover:border-red-400/40 text-slate-200 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
