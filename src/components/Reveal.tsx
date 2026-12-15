import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'up' | 'left' | 'right' | 'scale';
}

export default function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
}: RevealProps) {
  const { ref, visible, fromAbove } = useReveal<HTMLDivElement>();

  // When scrolling back up to an element that was above the viewport,
  // slide it smoothly downward into view instead of upward.
  const activeVariant =
    variant === 'up' && fromAbove ? 'down' : variant;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible && delayMs ? `${delayMs}ms` : '0ms' }}
      className={`reveal reveal-${activeVariant} ${
        visible ? 'reveal-visible' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
