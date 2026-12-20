// Keep all geometry reads ahead of writes. Measure a stable parent, animate its children.
export function bindSections(signal: AbortSignal) {
  const items = document.querySelectorAll<HTMLElement>([
    'main header[data-reveal]', '[data-layer="frame"]', '[data-layer="case"]',
    '#experiencia > ol > li', '#habilidades [data-reveal]', 'main figure', '#contato',
  ].join(','));
  const active = new Set<HTMLElement>();
  let frame = 0;

  function draw() {
    frame = 0;
    const height = window.innerHeight;
    const positions = Array.from(active, item => ({item, rect: item.getBoundingClientRect()}));
    for (const { item, rect } of positions) {
      const enter = Math.min(1, Math.max(0, (rect.top / height - .57) / .43));
      const leave = Math.min(1, Math.max(0, (.28 - rect.bottom / height) / .28));
      const drift = Math.min(1, Math.max(-1, (2 * rect.top + rect.height - height) / (height + rect.height)));
      item.style.setProperty('--edge', (enter - leave).toFixed(4));
      item.style.setProperty('--drift', drift.toFixed(4));
    }
  }

  function schedule() {
    if (active.size && !frame) frame = requestAnimationFrame(draw);
  }

  if (!window.IntersectionObserver) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) active.add(el);
      else active.delete(el);
    }
    schedule();
  }, { rootMargin: '64px' });
  items.forEach(item => observer.observe(item));
  window.addEventListener('scroll', schedule, { signal, passive: true });
  window.addEventListener('resize', schedule, { signal });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    items.forEach(item => {
      item.style.removeProperty('--edge');
      item.style.removeProperty('--drift');
    });
  });
}
