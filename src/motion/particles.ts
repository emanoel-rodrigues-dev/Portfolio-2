// Sample the actual glyphs, including web-font metrics and the current line breaks.
// The accessible HTML heading is always the final layer.
function sampleText(title: HTMLElement, canvas: HTMLCanvasElement) {
  const box = canvas.getBoundingClientRect();
  const textBox = title.getBoundingClientRect();
  const mask = document.createElement('canvas');
  mask.width = Math.ceil(textBox.width);
  mask.height = Math.ceil(textBox.height);
  const ctx = mask.getContext('2d');
  if (!ctx) return [];

  const font = getComputedStyle(title);
  ctx.font = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
  const metrics = ctx.measureText('M');
  const baseline = (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
  for (const letter of title.querySelectorAll<HTMLElement>('[data-letter]')) {
    const rect = letter.getBoundingClientRect();
    ctx.fillText((letter.textContent ?? '').toUpperCase(), rect.left - textBox.left,
      rect.top - textBox.top + rect.height / 2 + baseline);
  }

  const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
  const step = Math.max(1.5, mask.height / 65);
  const dots = [];
  for (let row = 0; row < mask.height; row += step) {
    for (let col = Math.random() * step; col < mask.width; col += step) {
      if (pixels[4 * (Math.floor(row) * mask.width + Math.floor(col)) + 3] < 90) continue;
      const angle = Math.random() * 2 * Math.PI;
      const radius = (0.14 + 0.55 * Math.random()) * Math.min(box.width, box.height);
      dots.push({
        x: textBox.left - box.left + col, y: textBox.top - box.top + row,
        dx: Math.cos(angle) * radius, dy: Math.sin(angle) * radius,
        size: step * (.34 + .6 * Math.random()), delay: Math.random() * .23,
      });
    }
  }
  return dots;
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function createParticles(canvas: HTMLCanvasElement, title: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let dots: ReturnType<typeof sampleText> = [];
  let width = 0, height = 0;
  const start = performance.now();
  let pointerX = 0, pointerY = 0, lastMove = -Infinity;

  const measure = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(2, window.devicePixelRatio, 2048 / Math.max(width, height));
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
    dots = sampleText(title, canvas);
  };

  const clear = () => ctx.clearRect(0, 0, width, height);

  const draw = (progress: number) => {
    const now = performance.now();
    const time = (now - start) / 1000;
    const touch = clamp(1 - (now - lastMove) / 650);
    const scatter = clamp((progress - .012) * 3);
    const intro = clamp((1.65 - time) / .48);
    const alpha = Math.max(intro, scatter < 1 ? Math.sin(scatter * Math.PI) : 0);
    clear();
    if (!alpha && !touch) return false;
    ctx.fillStyle = '#f3cd82';
    for (const dot of dots) {
      const near = touch && touch * clamp(1 - Math.hypot(dot.x - pointerX, dot.y - pointerY) / 95);
      if (!near && !alpha) continue;
      const drift = (1 - clamp((time - dot.delay) / .87)) ** 2;
      const spread = drift + scatter * .56 + near * .23;
      const curl = Math.sin(spread * Math.PI) * .29;
      const x = dot.x + dot.dx * spread - dot.dy * curl;
      const y = dot.y + dot.dy * spread + dot.dx * curl;
      ctx.globalAlpha = Math.max(near, alpha * (.95 - dot.delay));
      ctx.fillRect(x, y, dot.size, dot.size);
    }
    // Once assembled, wake up only on input, resize or scroll.
    return time < 1.65 || touch > 0;
  };

  function point(x: number, y: number) {
    pointerX = x;
    pointerY = y;
    lastMove = performance.now();
  }
  return { measure, draw, clear, point };
}
