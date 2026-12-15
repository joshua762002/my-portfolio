import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime('');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9898A3]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif italic text-base text-[#F4F4F5]">
            {PROFILE.name}
          </span>
          <span className="text-white/20">·</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-5">
          {localTime && (
            <span className="font-mono text-[11px]">
              Manila · {localTime}
            </span>
          )}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#D4D4DA] hover:text-[#E2C799] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
