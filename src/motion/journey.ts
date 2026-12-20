// Keep the tip of the gold line at reading height on both sides of the breakpoint.
export function bindJourney(signal: AbortSignal) {
  const list = document.querySelector<HTMLOListElement>('#experiencia > ol');
  if (!list) return;
  const markers = [...list.querySelectorAll<HTMLElement>('[data-reveal="scale"]')];
  let offsets: number[] = [];
  let current: HTMLElement | undefined;
  let frame = 0;
  let inView = true;

  function schedule() {
    if (inView && !frame) frame = requestAnimationFrame(draw);
  }

  function draw() {
    frame = 0;
    if (!list) return;
    const rect = list.getBoundingClientRect();
    const distance = window.innerHeight * .52 - rect.top;
    const progress = Math.min(1, Math.max(0, distance / rect.height));
    list.style.setProperty('--journey-fill', progress.toFixed(5));
    const next = markers[offsets.findLastIndex(y => y <= distance)];
    if (next !== current) {
      current?.removeAttribute('data-current');
      next?.setAttribute('data-current', '');
      current = next;
    }
  }

  // offsetTop is independent of each marker's animated scale and rotation.
  const size = new ResizeObserver(() => {
    offsets = markers.map(icon => icon.parentElement!.offsetTop + icon.offsetTop + icon.offsetHeight / 2);
    schedule();
  });
  size.observe(list);
  for (const item of list.children) size.observe(item);
  const visibility = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        // A jump to #experiencia can batch the initial hidden state with the visible one.
        inView = entries[entries.length - 1].isIntersecting;
        schedule();
      }, { rootMargin: '100px' })
    : null;
  visibility?.observe(list);
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    visibility?.disconnect();
    size.disconnect();
    list.style.removeProperty('--journey-fill');
    current?.removeAttribute('data-current');
  });
}
