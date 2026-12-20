import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { isCanvasMotion, type Motion } from './presets';
import { bindScene } from './scene';

export function HeroEffects({ motion }: { motion: Motion }) {
  const layer = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const fx = layer.current;
    const hero = fx?.closest('section');
    if (!fx || !hero) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let release: (() => void) | undefined;
    function sync() {
      release?.();
      if (!reduced.matches && fx && hero) release = bindScene(hero, fx, motion);
    }
    sync();
    reduced.addEventListener('change', sync);
    return () => {
      reduced.removeEventListener('change', sync);
      release?.();
    };
  }, [motion]);

  return (
    <div className="motion-fx" aria-hidden="true" ref={layer}>
      {motion === 'cinema' && <div className="beam" />}
      {motion === 'cortes' && Array.from({ length: 9 }, (_, i) =>
        <div className="slice" key={i} style={{ '--i': i } as CSSProperties} />
      )}
      {motion === 'orbita' && (
        <svg className="orbits" viewBox="0 0 840 480" fill="none">
          {[18, -18, -40].map((angle, i) => (
            <g key={angle} transform={`rotate(${angle} 420 240)`} style={{ '--i': i } as CSSProperties}>
              <ellipse cx="420" cy="240" rx="402" ry="136" pathLength="1" />
              <circle r={i === 0 ? 4 : 3} />
            </g>
          ))}
        </svg>
      )}
      {motion === 'eco' && <div className="waves"><i /><i /><i /></div>}
      {(motion === 'particulas' || isCanvasMotion(motion)) && <canvas />}
    </div>
  );
}
