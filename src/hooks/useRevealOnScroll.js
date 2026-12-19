import { useEffect, useRef, useState } from 'react';

export function useRevealOnScroll(options = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(reduced || !('IntersectionObserver' in window));
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: options.threshold, rootMargin: options.rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, options.threshold, options.rootMargin]);

  return [ref, isVisible];
}
