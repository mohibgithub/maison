import * as React from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useScrollReveal(deps: React.DependencyList = []) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const root = containerRef.current ?? document;

    root.querySelectorAll<HTMLElement>('[data-stagger-group]').forEach((group) => {
      let idx = 0;
      group.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        if (!el.style.getPropertyValue('--stagger')) {
          el.style.setProperty('--stagger', `${Math.min(idx, 6) * 70}ms`);
          idx++;
        }
      });
    });

    const targets = Array.from(root.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
    if (!targets.length) return;

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            observer.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return containerRef;
}
