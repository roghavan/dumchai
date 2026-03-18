import { useEffect, useRef } from 'react';

/**
 * Attaches an IntersectionObserver to trigger .reveal → .visible
 * on elements inside the container ref.
 */
export function useScrollReveal(threshold = 0.15) {
  const containerRef = useRef(null);

  useEffect(() => {
    const els = containerRef.current
      ? containerRef.current.querySelectorAll('.reveal')
      : document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold]);

  return containerRef;
}
