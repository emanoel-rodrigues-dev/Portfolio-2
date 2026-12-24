import { useEffect } from 'react';

/**
 * WebKit can drop a smooth scroll halfway while the titles animate in. After a click on
 * an anchor, asks for it again whenever the page stops, which does nothing once it got
 * there. Any input from the visitor ends the watch.
 */
export function useFinishAnchorScroll() {
  useEffect(() => {
    let timer = 0;
    const stop = () => window.clearInterval(timer);

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest('a[href^="#"]');
      const target = link && document.getElementById(link.getAttribute('href')!.slice(1));
      if (!target) return;

      stop();
      let last = window.scrollY;
      let checks = 0;
      timer = window.setInterval(() => {
        if (window.scrollY === last) target.scrollIntoView();
        last = window.scrollY;
        if (++checks === 15) stop();
      }, 200);
    };

    const inputs = ['wheel', 'touchstart', 'mousedown', 'keydown'] as const;
    document.addEventListener('click', onClick);
    inputs.forEach(name => window.addEventListener(name, stop, { passive: true }));
    return () => {
      stop();
      document.removeEventListener('click', onClick);
      inputs.forEach(name => window.removeEventListener(name, stop));
    };
  }, []);
}
