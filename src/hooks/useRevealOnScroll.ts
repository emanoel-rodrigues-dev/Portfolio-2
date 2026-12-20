import { useEffect } from 'react';

/**
 * Observes every [data-reveal] element once and adds `.is-visible` when it
 * enters the viewport. CSS only hides those elements under html.js and
 * prefers-reduced-motion: no-preference, so content never depends on this.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const preview = document.querySelector('[data-motion]') !== null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      preview
        ? { rootMargin: '0px 0px -3% 0px', threshold: 0.01 }
        : { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    // A keyboard jump can reach a card before the observer runs.
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('[data-reveal]');
      if (target) {
        target.classList.add('is-visible');
        observer.unobserve(target);
      }
    };
    document.addEventListener('focusin', revealFocused);
    return () => {
      document.removeEventListener('focusin', revealFocused);
      observer.disconnect();
    };
  }, []);
}
