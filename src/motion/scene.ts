import { createGraphic } from './graphics';
import { bindSections } from './sections';
import { isCanvasMotion, type Motion } from './presets';
import { bindJourney } from './journey';
import { createParticles } from './particles';

// Only update the hero while it is on screen. No synthetic scrolling or React renders.
export function bindScene(hero: HTMLElement, fx: HTMLElement, motion: Motion) {
  const title = hero.querySelector('h1')!;
  const canvas = fx.querySelector('canvas');
  const events = new AbortController();
  const { signal } = events;
  bindJourney(signal);
  bindSections(signal);
  const effect = canvas && (isCanvasMotion(motion)
    ? createGraphic(canvas, title, motion, schedule, signal)
    : createParticles(canvas, title));
  let frame = 0;
  let height = 1;
  let inView = true;
  let previous = -1;

  function draw() {
    frame = 0;
    const progress = Math.max(0, Math.min(1, window.scrollY / height));
    if (progress !== previous) {
      hero.style.setProperty('--travel', progress.toFixed(4));
      previous = progress;
    }
    if (effect?.draw(progress) && inView) schedule();
  }

  function schedule() {
    if (inView && !frame) frame = requestAnimationFrame(draw);
  }

  function resize() {
    height = hero.offsetHeight;
    const copy = hero.querySelector<HTMLElement>('[data-layer="copy"]')!;
    const center = copy.offsetTop + title.offsetTop + title.offsetHeight / 2;
    fx.style.setProperty('--center', `${center}px`);
    effect?.measure();
    schedule();
  }

  const size = new ResizeObserver(resize);
  size.observe(hero);
  size.observe(title);
  document.fonts.ready.then(() => { if (!signal.aborted) resize(); });
  window.addEventListener('scroll', schedule, { passive: true, signal });
  const visibility = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        inView = entries[entries.length - 1].isIntersecting;
        if (inView) schedule();
      })
    : null;
  visibility?.observe(hero);

  // Keep touch scrolling completely native. Perspective follows a fine pointer only.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    if (motion === 'orbita' || motion === 'cinema' || isCanvasMotion(motion)) trackPointer(hero, signal);
    if (motion === 'orbita' || motion === 'assinatura' || motion === 'definitiva') {
      document.querySelectorAll<HTMLElement>('[data-layer="case"], [data-layer="frame"]')
        .forEach(el => trackPointer(el, signal));
    }
    if (effect) {
      hero.addEventListener('pointermove', e => {
        effect.point(e.clientX, e.clientY + window.scrollY);
        schedule();
      }, { signal });
    }
  }
  resize();
  return () => {
    events.abort();
    cancelAnimationFrame(frame);
    visibility?.disconnect();
    size.disconnect();
    hero.style.removeProperty('--travel');
    effect?.clear();
  };
}

function trackPointer(el: HTMLElement, signal: AbortSignal) {
  function apply(x: number, y: number) {
    el.style.setProperty('--mx', x.toFixed(3));
    el.style.setProperty('--my', y.toFixed(3));
  }
  el.addEventListener('pointermove', event => {
    const box = el.getBoundingClientRect();
    apply(2 * (event.clientX - box.left) / box.width - 1, 2 * (event.clientY - box.top) / box.height - 1);
  }, { signal });
  el.addEventListener('pointerleave', () => apply(0, 0), { signal });
  signal.addEventListener('abort', () => {
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  });
}
