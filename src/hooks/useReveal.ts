import { useEffect, useRef, useState } from 'react';

export type ScrollDirection = 'down' | 'up';

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.08) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const [fromAbove, setFromAbove] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          // Track whether element exited above or below viewport so
          // scrolling down slides up, and scrolling up slides down.
          setFromAbove(entry.boundingClientRect.top < 0);
          setVisible(false);
        }
      },
      { threshold, rootMargin: '-20px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible, fromAbove };
}
