import { useEffect, useRef } from 'react';

export function useStudioReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = section.querySelectorAll<HTMLElement>('[data-studio-reveal]');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-studio-reveal', 'visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    elements.forEach((element) => {
      element.dataset.studioReveal = 'pending';
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return ref;
}
