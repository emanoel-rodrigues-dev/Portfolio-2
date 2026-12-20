import type { CanvasMotion } from '../presets';
import { clamp, gold, smooth, type View } from './geometry';
import { aurora, constellation, iris, portal } from './light';
import { engraving, engrave, film, fold, gallery, mosaic, tide } from './photography';

const scenes: Record<CanvasMotion, [(view: View) => void, number]> = {
  iris: [iris, .94], gravura: [engraving, .64], portal: [portal, .87],
  aurora: [aurora, .91], mosaico: [mosaic, .37], dobra: [fold, .36],
  constelacao: [constellation, .95], pelicula: [film, .64], mare: [tide, .85], galeria: [gallery, .77],
  assinatura: [aurora, .91],
  definitiva: [aurora, .91],
};

// Match the hero's cover crop. Assets are decoded once, outside the draw loop.
function crop(target: HTMLCanvasElement, image: HTMLImageElement, width: number, height: number) {
  const ratio = Math.min(1, 1280 / width, 1350 / height);
  target.width = Math.round(width * ratio);
  target.height = Math.round(height * ratio);
  const k = Math.max(target.width / image.naturalWidth, target.height / image.naturalHeight);
  const w = image.naturalWidth * k, h = image.naturalHeight * k;
  const ctx = target.getContext('2d', {willReadFrequently: true})!;
  ctx.filter = 'grayscale(1) contrast(1.06)';
  ctx.drawImage(image, (target.width - w) / 2, (target.height - h) * .3, w, h);
}

function reflect(target: HTMLCanvasElement, title: HTMLElement) {
  const font = getComputedStyle(title);
  target.width = title.offsetWidth;
  target.height = title.offsetHeight;
  const ctx = target.getContext('2d')!;
  ctx.font = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
  ctx.fillStyle = gold;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const words = title.getAttribute('aria-label')!.toUpperCase().split(' ');
  words.forEach((word, i) => ctx.fillText(word, target.width / 2,
    (i + .5) * target.height / words.length, target.width));
}

export function createGraphic(canvas: HTMLCanvasElement, title: HTMLElement, motion: CanvasMotion,
  schedule: () => void, signal: AbortSignal) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  signal.addEventListener('abort', () => { canvas.style.display = ''; }, { once: true });
  const [render, intensity] = scenes[motion];
  const portrait = document.createElement('canvas');
  const lettering = document.createElement('canvas');
  portrait.width = 0;
  const started = performance.now();
  let width = 0, height = 0, center = 0;
  let pointer = 0, targetX = 0, targetY = 0, mx = 0, my = 0, lastMove = -Infinity;
  let preparedWidth = 0, preparedHeight = 0;
  let level = 0, offAt = 0, lastFrame = 0;
  const gaps: number[] = [];
  let source: HTMLImageElement | undefined;
  const projects: HTMLImageElement[] = [];

  function load(url: string) {
    const img = new Image();
    img.addEventListener('load', () => {
      if (source === img) prepare();
      schedule();
    }, { once: true, signal });
    img.src = url;
    return img;
  }

  if (['gravura', 'pelicula', 'dobra', 'mosaico'].includes(motion)) {
    const photo = document.querySelector<HTMLImageElement>('[data-layer="photo"] img:last-child');
    if (photo) source = load(photo.src);
  } else if (motion === 'galeria') {
    document.querySelectorAll<HTMLSourceElement>('[data-layer="case"] source')
      .forEach(item => projects.push(load(item.srcset)));
  }

  function prepare() {
    if (!source?.naturalWidth || !width || !height) return;
    if (preparedWidth === width && preparedHeight === height) return;
    preparedWidth = width;
    preparedHeight = height;
    crop(portrait, source, width, height);
    if (motion === 'gravura') engrave(portrait);
  }

  function measure() {
    const changed = width !== canvas.clientWidth || height !== canvas.clientHeight;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    center = title.offsetParent instanceof HTMLElement
      ? title.offsetParent.offsetTop + title.offsetTop + title.offsetHeight / 2 : height / 2;
    if (motion === 'mare') reflect(lettering, title);
    const density = Math.min(level ? 1 : 2, window.devicePixelRatio, 1860 / Math.max(1, width, height));
    if (!changed && canvas.width === Math.round(width * density)) return;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx!.setTransform(density, 0, 0, density, 0, 0);
    prepare();
  }

  const clear = () => ctx.clearRect(0, 0, width, height);
  // Without GPU raster the light misses frames. When a quarter of 24 drawn frames come later than 20 ms,
  // draw it at 1x with half the strands (30 Hz power saving modes land here too). When frames still skip
  // refreshes (later than 1.5x the fastest gap), fade it out and hide the canvas.
  function sample(now: number) {
    if (level === 2 || gaps.length === 24 || now - started < 300) return;
    if (lastFrame && now - lastFrame < 100) gaps.push(now - lastFrame);
    lastFrame = now;
    if (gaps.length < 24) return;
    const limit = level ? Math.max(20, 1.5 * Math.min(...gaps)) : 20;
    if (gaps.filter(gap => gap > limit).length > 6) {
      level++;
      gaps.length = 0;
      lastFrame = 0;
      if (level === 1) measure();
      else offAt = now;
    }
  }

  function draw(travel: number) {
    const now = performance.now();
    const elapsed = (now - started) / 1000;
    const fade = level === 2 ? 1 - smooth((now - offAt) / 400) : 1;
    if (!fade) {
      canvas.style.display = 'none';
      return false;
    }
    // The signature wave settles into a faint still frame, then follows input.
    const signature = motion === 'assinatura';
    const time = signature
      ? 3.05 - Math.max(0, 1 - elapsed / 4) ** 2 * 3.05
      : Math.min(elapsed, 3.05);
    const response = smooth(1 - (now - lastMove) / 1050);
    pointer += (response - pointer) * .16;
    const intro = 1 - smooth((elapsed - 1.55) / 1.5);
    const scroll = .7 * Math.sin(Math.PI * clamp(travel * 1.33));
    const light = signature ? .29 + .71 * intro + .36 * pointer * (1 - intro) : intro;
    const alpha = fade * intensity * Math.max(light, scroll, pointer * .27);
    mx += (targetX - mx) * .12;
    my += (targetY - my) * .12;
    clear();
    if (alpha > .001 && width && height) {
      ctx!.save();
      ctx!.globalAlpha = alpha;
      render({ctx: ctx!, width, height, center, time, travel, mx, my, portrait, lettering, projects, lite: level > 0});
      ctx!.restore();
      sample(now);
    }
    // No permanent render loop. Pointer and scroll resume a settled composition.
    return level === 2 || (signature ? elapsed < 4 : intro > 0) || response > 0 || pointer > .001;
  }

  function point(x: number, y: number) {
    targetX = 2 * x / Math.max(1, width) - 1;
    targetY = 2 * y / Math.max(1, height) - 1;
    lastMove = performance.now();
  }
  return {measure, draw, point, clear};
}
