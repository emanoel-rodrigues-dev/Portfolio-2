export type View = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  center: number;
  time: number;
  travel: number;
  mx: number;
  my: number;
  portrait: HTMLCanvasElement;
  projects: HTMLImageElement[];
  lettering: HTMLCanvasElement;
  lite: boolean;
};

export const tau = 2 * Math.PI;
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const ease = (n: number) => 1 - (1 - clamp(n)) ** 3;
export const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
export const gold = '#e3bc76';

// Stable coordinates keep the same stars and tiles in place on reverse scroll.
export function random(seed: number) {
  const n = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function halo(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  const fill = ctx.createRadialGradient(x, y, 0, x, y, radius);
  fill.addColorStop(0, color);
  fill.addColorStop(1, 'rgba(170,105,39,0)');
  ctx.fillStyle = fill;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function circle(ctx: CanvasRenderingContext2D, radius: number) {
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, tau);
  ctx.stroke();
}
