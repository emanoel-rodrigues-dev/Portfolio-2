import { useLayoutEffect, useRef, useState } from 'react';

// Translate the image, not the centre of the dialog: the header has a different
// height on narrow screens. A uniform scale keeps the dashboard in proportion.
function imageTransition(dialog: HTMLDialogElement, thumbnail: HTMLElement, closing: boolean) {
  const image = dialog.querySelector('picture');
  if (!image) return;
  const source = thumbnail.getBoundingClientRect();
  const box = dialog.getBoundingClientRect();
  const target = image.getBoundingClientRect();
  if (!target.width || !source.width) return;

  const scale = source.width / target.width;
  const header = target.top - box.top;
  const dx = source.left - box.left - (target.left - box.left) * scale;
  const dy = source.top - box.top - header * scale;
  const small = {
    transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
    clipPath: `inset(${header}px 0 0 0 round 6px)`,
  };
  const full = { transform: 'translate(0, 0) scale(1)', clipPath: 'inset(0 0 0 0 round 6px)' };

  return dialog.animate(closing ? [full, small] : [small, full], {
    duration: closing ? 320 : 470,
    easing: closing ? 'cubic-bezier(.5, 0, .22, 1)' : 'cubic-bezier(.21, .75, .18, 1)',
    fill: 'both',
  });
}

export function useProjectPreview() {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const transition = useRef<Animation | undefined>(undefined);
  const [state, setState] = useState<'idle' | 'open' | 'closed'>('idle');

  function close() {
    const modal = dialog.current;
    const source = trigger.current;
    const current = transition.current;
    if (!modal?.open || 'closing' in modal.dataset) return;
    if (!current || !source || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modal.close();
      return;
    }
    modal.dataset.closing = '';
    if (current.playState === 'running') {
      // Esc or a tap during expansion should turn around at the current frame.
      current.reverse();
    } else {
      current.cancel();
      transition.current = imageTransition(modal, source, true);
    }
    const exit = transition.current;
    if (exit) exit.onfinish = () => modal.close();
    else modal.close();
  }

  useLayoutEffect(() => {
    const modal = dialog.current;
    const source = trigger.current;
    if (!modal || !source || state !== 'open') return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const animated = !!modal.closest('[data-motion]') && !reduced.matches && !!modal.animate;
    const overflow = document.body.style.overflow;
    if (animated) modal.dataset.expand = '';
    document.body.style.overflow = 'hidden';
    modal.showModal();
    const picture = modal.querySelector('picture');
    if (picture) picture.scrollTop = 0;
    if (animated) transition.current = imageTransition(modal, source, false);

    function finish() {
      transition.current?.finish();
    }
    reduced.addEventListener('change', finish);
    const url = location.href;
    history.replaceState(history.state, '', location.pathname + location.search);
    history.pushState({ ...history.state, preview: true }, '');
    window.addEventListener('popstate', close);
    const restore = () => history.replaceState(history.state, '', url);
    return () => {
      window.removeEventListener('popstate', close);
      if (history.state?.preview) {
        window.addEventListener('popstate', restore, { once: true });
        history.back();
      } else restore();
      reduced.removeEventListener('change', finish);
      transition.current?.cancel();
      transition.current = undefined;
      delete modal.dataset.closing;
      delete modal.dataset.expand;
      document.body.style.overflow = overflow;
      if (modal.open) modal.close();
    };
  }, [state]);

  return {
    trigger, dialog, mounted: state !== 'idle',
    open: () => setState('open'), close,
    onClose: () => setState('closed'),
  };
}
