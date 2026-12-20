import { clamp, ease, gold, halo, random, smooth, type View } from './geometry';

// Render an engraving once per size. Curved scan lines grow heavier in highlights.
export function engrave(source: HTMLCanvasElement) {
  const {width, height} = source;
  const ctx = source.getContext('2d')!;
  const image = ctx.getImageData(0, 0, width, height);
  const pixels = image.data;
  const gap = Math.max(4.5, width / 154);
  const shifts = Array.from({length: width}, (_, x) => Math.sin(x * .016) * gap);
  for (let y = 0, i = 0; y < height; y++) {
    const curve = Math.sin(y * .015);
    for (let x = 0; x < width; x++, i += 4) {
      const radius = pixels[i + 1] * gap * .0018;
      const distance = Math.abs((y + gap + shifts[x] * curve) % gap - gap / 2);
      const amount = clamp(radius - distance + .5);
      pixels[i] = 16 + amount * 220;
      pixels[i + 1] = 15 + amount * 177;
      pixels[i + 2] = 14 + amount * 112;
    }
  }
  ctx.putImageData(image, 0, 0);
}

export function engraving({ctx, width, height, time, travel, portrait, mx}: View) {
  if (!portrait.width) return;
  const shift = width * (1.3 * smooth(time / 1.12) - .13 - travel * .74 + mx * .035);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(shift + width * .13, 0);
  ctx.lineTo(shift - width * .13, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(portrait, 0, 0, width, height);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

export function mosaic({ctx, width, height, portrait, time, travel, mx, my}: View) {
  if (!portrait.width) return;
  const columns = width < 700 ? 12 : 22;
  const cell = width / columns;
  for (let row = 0; row * cell < height; row++) {
    for (let col = 0; col < columns; col++) {
      const x = col * cell, y = row * cell;
      const seed = random(row * columns + col);
      const delay = (x / width + y / height) * .29 + seed * .38;
      const arrival = smooth((time - delay + .17) / .68);
      const disperse = clamp(travel * (1 + seed));
      const k = arrival * (1 - disperse);
      if (k < .005) continue;
      const w = cell * k + .4;
      const dx = x + (cell - w) / 2 + seed * (mx * 18 + disperse * (x - width * .5));
      const dy = y + (cell - w) / 2 + seed * (my * 18 + disperse * (y - height * .5));
      if (arrival < .35) {
        ctx.fillStyle = seed > .56 ? gold : '#4a3925';
        ctx.fillRect(dx, dy, w, w);
      } else {
        ctx.drawImage(portrait, x / width * portrait.width, y / height * portrait.height,
          cell / width * portrait.width, cell / height * portrait.height, dx, dy, w, w);
      }
    }
  }
}

// A seven-panel accordion. Adjacent panels share a hinge even as they turn.
export function fold({ctx, width, height, time, travel, portrait, mx}: View) {
  if (!portrait.width) return;
  const open = ease(time / 1.68);
  const phase = (.98 - open * .98 + travel * .76) * Math.PI / 2;
  const projected = width / 7 * Math.cos(phase);
  const depth = Math.sin(phase) * Math.min(height, width) * .085;
  const left = (width - projected * 7) / 2 + mx * depth;
  for (let i = 0; i < 7; i++) {
    const sign = i % 2 ? 1 : -1;
    const x = left + i * projected;
    for (let j = 0; j < 20; j++) {
      const sourceX = (i + j / 20) / 7 * portrait.width;
      const y = sign * depth * (1 - 2 * j / 20);
      ctx.drawImage(portrait, sourceX, 0, portrait.width / 140, portrait.height,
        x + j / 20 * projected, y, projected / 20 + .65, height - y * 2);
    }
    const gradient = ctx.createLinearGradient(x, 0, x + projected, 0);
    gradient.addColorStop(sign < 0 ? 0 : 1, `rgba(246,196,121,${.38 * Math.sin(phase)})`);
    gradient.addColorStop(sign < 0 ? 1 : 0, `rgba(0,0,0,${.92 * Math.sin(phase)})`);
    ctx.fillStyle = gradient;
    ctx.fillRect(x, 0, projected, height);
  }
}

export function film({ctx, width, height, time, travel, portrait, mx}: View) {
  if (!portrait.width) return;
  const w = Math.min(width * .345, height * .55);
  const h = w * 1.2;
  for (const sign of [-1, 1]) {
    ctx.save();
    ctx.translate(width * (.5 + sign * (width < 760 ? .49 : .42)) + mx * w * .09, height * .5);
    ctx.rotate(-.14 + travel * .22);
    ctx.fillStyle = '#090909';
    ctx.fillRect(-w / 2, -height, w, height * 2);
    const offset = sign * (ease(time / 1.9) * 1.6 + travel * 2.3);
    for (let i = -Math.ceil(height / h) - 1; i <= Math.ceil(height / h) + 1; i++) {
      const y = (i + offset % 1 - .5) * h;
      ctx.fillStyle = '#94703c';
      for (let j = 0; j < 12; j++) {
        for (const side of [-.47,.43]) {
          ctx.fillRect(side * w, y + j * h / 12, w * .04, w * .063);
        }
      }
      const crop = portrait.width > portrait.height ? portrait.height / 1.36 : portrait.width;
      const factor = (i - Math.trunc(offset)) % 2 === 0 ? .94 : .74;
      const size = Math.min(crop, portrait.height / 1.36) * factor;
      ctx.drawImage(portrait, (portrait.width - size) / 2, (portrait.height - size * 1.36) * .26,
        size, size * 1.36, -w * .41, y, w * .82, h * .93);
    }
    ctx.restore();
  }
  halo(ctx, width * (.18 + .76 * smooth(time / 1.8)), height * .36, width * .39, '#e481259c');
}

export function tide({ctx, width, time, center, travel, lettering, mx, my}: View) {
  const horizon = center + lettering.height / 2 - travel * 104 + my * 13;
  const shift = (1 - smooth(time / 1.5)) * 32 + travel * 70;
  const ink = ctx.globalAlpha;
  const wave = time * 4 + travel * 11 + mx * 3;
  ctx.translate(width / 2, horizon);
  ctx.scale(1, -.84);
  for (let y = 0; y < lettering.height; y += 2) {
    const depth = y / lettering.height;
    const dx = (Math.sin(y * .34 + wave) + Math.cos(y * .112 - wave)) * (3 + depth * 22 + shift);
    ctx.globalAlpha = ink * .72 * (1 - depth) ** 2;
    ctx.drawImage(lettering, 0, lettering.height - y - 2, lettering.width, 2,
      -lettering.width / 2 + dx, -y - 2, lettering.width, 2);
  }
  ctx.globalAlpha = ink;
  ctx.scale(1, -1);
  ctx.strokeStyle = '#efc483ab';
  for (let i = 0; i < 7; i++) {
    const r = width * .51 * ((time * .32 + i / 7 + travel) % 1);
    ctx.globalAlpha = ink * (1 - r / (width * .51));
    ctx.beginPath();
    ctx.ellipse(mx * width * .13, 0, r, r * .135, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function gallery({ctx, width, height, center, time, travel, mx, my, projects}: View) {
  const size = Math.min(width * (width < 600 ? .43 : .256), height * .53);
  projects.forEach((image, i) => {
    if (!image.naturalWidth) return;
    const sign = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2) - 1;
    const t = ease((time - i * .085) / 1.55);
    const distance = t * .85 + .15 + travel * 1.1;
    const scale = distance * (row === 0 ? 1.08 : .86);
    const x = width * .5 + sign * (width * (width < 760 ? .54 : .43) * distance + row * size * .07) - mx * 26 * scale;
    const y = center + height * (row * .225 + .045) * distance - my * 22 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(sign * (.58 * (1 - t) + row * .1 + .04 - travel * .22));
    ctx.transform(1, -sign * .08, 0, 1, 0, 0);
    const h = size * .5625;
    ctx.beginPath();
    ctx.roundRect(-size / 2, -h / 2, size, h, 5);
    ctx.clip();
    ctx.drawImage(image, -size / 2, -h / 2, size, h);
    ctx.lineWidth = 2.25;
    ctx.strokeStyle = gold;
    ctx.stroke();
    ctx.restore();
  });
}
