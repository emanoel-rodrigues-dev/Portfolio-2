import { circle, clamp, ease, gold, halo, random, smooth, tau, type View } from './geometry';

// Nine blades slide past one another. The tick ring remains just outside the aperture.
export function iris({ ctx, width, height, center, time, travel, mx, my }: View) {
  const r = Math.min(width * .435, height * .39);
  const open = smooth(time / 1.32);
  const radius = r * (.045 + open * .99) * (1 - travel * .68);
  ctx.translate(width / 2 + mx * r * .07, center + my * r * .045 - travel * height * .11);
  ctx.rotate((open - 1) * 1.22 - travel * 2.3 + mx * .18);
  const size = Math.max(width, height) * 1.6;
  ctx.beginPath();
  ctx.rect(-size, -size, size * 2, size * 2);
  ctx.arc(0, 0, radius, 0, tau, true);
  ctx.clip('evenodd');
  ctx.fillStyle = 'rgba(13,13,13,.94)';
  ctx.fillRect(-size,-size,size * 2,size * 2);
  for (let i = 0; i < 9; i++) {
    const shade = ctx.createLinearGradient(radius, 0, radius + r * .72, -r * .47);
    shade.addColorStop(0, '#3b3327');
    shade.addColorStop(.05, '#292722');
    shade.addColorStop(1, '#111111');
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(radius, size);
    ctx.lineTo(radius + size, size * 1.25);
    ctx.lineTo(radius + size, 0);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(tau / 9);
  }
  ctx.strokeStyle = gold;
  ctx.lineWidth = 1.4;
  circle(ctx, radius + .5);
  ctx.strokeStyle = '#e1c58e70';
  ctx.lineWidth = .8;
  circle(ctx, radius + r * .1);
  ctx.rotate(time * .25);
  ctx.beginPath();
  for (let i = 0; i < 120; i++) {
    ctx.moveTo(radius + r * .025, 0);
    ctx.lineTo(radius + r * (i % 10 ? .046 : .085), 0);
    ctx.rotate(tau / 120);
  }
  ctx.stroke();
}

// Project a sequence of frames through a moving vanishing point.
export function portal({ctx, width, height, center, time, travel, mx, my}: View) {
  const t = 1.4 * ease(time / 2) + travel * 3.5;
  ctx.translate(width / 2 + mx * width * .055, center + my * height * .055);
  ctx.rotate((1 - ease(time / 1.9)) * -.42 + mx * .055 + travel * .6);
  for (let i = 0; i < 12; i++) {
    const z = ((i + t * 3) % 12) / 12;
    const k = (.24 + z * .88) ** 3;
    const w = width * .96 * k;
    const h = height * .8 * k;
    ctx.save();
    ctx.rotate((z - 1) * (.24 + travel * .75));
    ctx.strokeStyle = `rgba(226,186,111,${Math.sin(z * Math.PI) * (.26 + (i % 3 === 0 ? .52 : 0))})`;
    ctx.lineWidth = .65 + k;
    ctx.beginPath();
    ctx.roundRect(-w, -h, 2 * w, 2 * h, 4 * k);
    ctx.stroke();
    if (i % 3 === 0) {
      ctx.fillStyle = gold;
      ctx.fillRect(w - 2, h - 2, 4, 4);
      ctx.fillRect(-w - 2, -h - 2, 4, 4);
    }
    ctx.restore();
  }
  halo(ctx, 0, 0, Math.min(width, height) * .35, '#d698433d');
}

export function aurora({ctx, width, height, center, time, travel, mx, my, lite}: View) {
  const phase = time * 1.55 + travel * 7 + mx * .75;
  const amplitude = Math.min(height * .19, width * .29);
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(0, center + my * 34 + travel * 65);
  halo(ctx, width * (.49 + Math.sin(phase) * .25), 0, amplitude * 1.65, '#b9712929');
  const fade = ctx.createLinearGradient(0, 0, width, 0);
  fade.addColorStop(0, '#7d3d1205');
  fade.addColorStop(.26, '#b8702438');
  fade.addColorStop(.48, '#f6d6a335');
  fade.addColorStop(.75, '#d191413e');
  fade.addColorStop(1, '#bd74220b');
  ctx.strokeStyle = fade;
  for (let j = 0; j <= 64; j += lite ? 2 : 1) {
    const strand = j / 64;
    ctx.lineWidth = j % 9 ? .76 : 1.95;
    ctx.beginPath();
    for (let i = 0; i <= 104; i++) {
      const x = i / 104;
      const y = Math.sin(x * 6.3 + phase + strand * 1.4) * .68 +
        Math.sin(x * 11 - phase * .68 + strand * .9) * .37 + (strand - .5) * .8;
      ctx.lineTo(width * x, amplitude * y);
    }
    ctx.stroke();
  }
}

const stars = Array.from({length: 94}, (_, i) => ({
  x: random(i), y: random(i + 174), depth: random(i + 351),
}));

export function constellation({ctx, width, height, center, time, travel, mx, my}: View) {
  const span = Math.max(.7, 1 - travel * .4);
  const size = Math.min(212, width * .25);
  const points = stars.slice(0, width < 600 ? 54 : stars.length).map(({x, y, depth}) => {
    const distance = (.32 + .68 * ease((time + .22 - depth * .4) / 1.9)) / span;
    return {
      x: width * (.5 + (x - .5) * distance) + mx * 50 * depth,
      y: center + height * (y - .47) * .96 * distance + my * 44 * depth - depth * travel * 150,
      depth,
    };
  });
  ctx.lineWidth = .8;
  const trace = ease(time / 1.8);
  for (const [i, a] of points.entries()) {
    for (let j = 0; j < i; j++) {
      const b = points[j];
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = (dx * dx + dy * dy) / (size * size);
      if (d >= 1) continue;
      ctx.strokeStyle = `rgba(230,190,128,${(1 - d) * .52 * distanceFade(a.depth)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + dx * trace, a.y + dy * trace);
      ctx.stroke();
    }
    const radius = .6 + a.depth * 1.35;
    if (a.depth > .77) {
      const glint = (1 + Math.sin(i * 2 + time * 4)) * 5 + 5;
      halo(ctx, a.x, a.y, glint * 1.35, '#fec97598');
      ctx.fillStyle = '#f8daa7c4';
      ctx.fillRect(a.x - glint / 2, a.y, glint, .8);
      ctx.fillRect(a.x, a.y - glint / 2, .8, glint);
    }
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(a.x, a.y, radius, 0, tau);
    ctx.fill();
  }
  function distanceFade(depth: number) {
    return clamp(time * 2 - depth * .5);
  }
}
