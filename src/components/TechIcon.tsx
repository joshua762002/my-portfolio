import type { SkillItem } from '../data/portfolio';

interface TechIconProps {
  id: SkillItem['id'];
  className?: string;
}

export default function TechIcon({ id, className = 'w-6 h-6' }: TechIconProps) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z"
            stroke="#F97316"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8h7.6l-.3 3.2H8.5l.4 3.5 3.1.9 3.1-.9.3-2"
            stroke="#FDBA74"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            stroke="#60A5FA"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M11 9.5a3.5 3.5 0 1 0 0 5M14.5 12h3M16 10.5v3"
            stroke="#BFDBFE"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="#FACC15"
            strokeWidth="1.75"
          />
          <path
            d="M10.5 10.5v5a1.5 1.5 0 0 1-3 0M14 14.8c.3.9 1.1 1.4 2.1 1.4 1 0 1.7-.5 1.7-1.4 0-.9-.7-1.2-1.8-1.6-1-.3-1.7-.7-1.7-1.5 0-.8.7-1.4 1.7-1.4.8 0 1.4.3 1.7.9"
            stroke="#FEF08A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="5.8"
            stroke="#818CF8"
            strokeWidth="1.75"
          />
          <path
            d="M7 14v-4h1.6a1.1 1.1 0 0 1 0 2.2H7M11.2 14v-4m0 2h2.2v2m2.6 0v-4h1.6a1.1 1.1 0 0 1 0 2.2H16"
            stroke="#C7D2FE"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#38BDF8" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.5c-2.8 0-3.5 1.2-3.5 2.7v2h4.2v1H6.8C5 9.2 4 10.4 4 12.2c0 1.8 1 3 2.8 3h1.5v-1.9c0-1.6 1.2-2.8 2.9-2.8h4c1.3 0 2.3-1 2.3-2.3V6.2c0-1.5-.8-2.7-3.5-2.7H12Z"
            stroke="#60A5FA"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M12 20.5c2.8 0 3.5-1.2 3.5-2.7v-2h-4.2v-1h5.9c1.8 0 2.8-1.2 2.8-3 0-1.8-1-3-2.8-3h-1.5v1.9c0 1.6-1.2 2.8-2.9 2.8h-4c-1.3 0-2.3 1-2.3 2.3v2c0 1.5.8 2.7 3.5 2.7H12Z"
            stroke="#FACC15"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="#3B82F6"
            strokeWidth="1.75"
          />
          <path
            d="M7.5 10.5h4.5m-2.25 0v5.5M14 14.8c.3.8 1 1.3 2 1.3 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.2-1.7-1.5-1-.3-1.7-.7-1.7-1.5 0-.8.7-1.3 1.7-1.3.8 0 1.3.3 1.6.8"
            stroke="#93C5FD"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
