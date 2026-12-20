import { useEffect, useState } from 'react';
import App from '../App';
import { HeroEffects } from './HeroEffects';
import { isCanvasMotion, numberOf, presets, type Motion } from './presets';
import './motion.scss';
import styles from './Studio.module.scss';

export function Studio({ params }: { params: URLSearchParams }) {
  const comparing = params.has('comparar');
  const [version, setVersion] = useState(() =>
    presets.find(p => p.id === params.get('motion'))?.id ?? (comparing ? presets[presets.length - 1].id : undefined)
  );
  const [take, replay] = useState(0);

  function play(id: Motion) {
    if (document.querySelector('dialog[open], nav button[aria-expanded="true"]')) return;
    const url = new URL(location.href);
    url.searchParams.set('motion', id);
    if (url.protocol !== 'file:') history.replaceState(null, '', url);
    setVersion(id);
    replay(n => n + 1);
  }

  // The motion bundle can mount after the browser has tried to follow a deep link.
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) target.scrollIntoView({ behavior: 'instant' });
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!comparing) return;
    const original = document.title;
    const index = presets.findIndex(item => item.id === version);
    if (index >= 0) document.title = `${numberOf(index)} · ${presets[index].name} — ${original}`;
    return () => { document.title = original; };
  }, [comparing, version]);

  useEffect(() => {
    if (!comparing || !version) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
          event.target instanceof HTMLSelectElement) return;
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, [contenteditable]')) return;
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      const index = presets.findIndex(item => item.id === version);
      const choice = step ? presets[(index + step + presets.length) % presets.length] : presets[Number(event.key) - 1];
      if (choice && !document.querySelector('dialog[open], nav button[aria-expanded="true"]')) {
        event.preventDefault();
        play(choice.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [comparing, version]);

  if (!version) return <App />;
  return (
    <>
      {comparing && <Controls version={version} play={play} />}
      <div key={take} data-motion={version} data-graphic={isCanvasMotion(version) || undefined}>
        <App heroEffects={<HeroEffects motion={version} />} />
      </div>
    </>
  );
}

function Controls({ version, play }: { version: Motion; play: (id: Motion) => void }) {
  const [collapsed, setCollapsed] = useState(false);
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const index = presets.findIndex(item => item.id === version);
  const go = (step: number) => play(presets[(index + step + presets.length) % presets.length].id);
  const toggle = collapsed ? 'Mostrar comparador' : 'Recolher comparador';
  return (
    <aside className={styles.bar} data-closed={collapsed} aria-label="Comparar animações">
      {!collapsed && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Versão anterior" title="Anterior (←)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <select aria-label="Animação" value={version} onChange={e => play(e.target.value as Motion)}>
            {presets.map(({ id, name }, i) => <option key={id} value={id}>{numberOf(i)} · {name}</option>)}
          </select>
          <button type="button" onClick={() => go(1)} aria-label="Próxima versão" title="Próxima (→)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className={styles.options}>
            {presets.map(({ id, name }, i) => (
              <button key={id} type="button" aria-pressed={version === id} title={name}
                aria-label={`${numberOf(i)} · ${name}`} onClick={() => play(id)}>
                {numberOf(i)}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => play(version)} aria-label="Repetir animação" title="Repetir animação">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" /></svg>
          </button>
          <a href={`?motion=${version}${hash}`} target="_blank" rel="noreferrer"
            aria-label="Abrir versão sem controles" title="Abrir versão sem controles">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h7v7m0-7L9 15M9 5H4v15h15v-5" /></svg>
          </a>
        </>
      )}
      <button type="button" onClick={() => setCollapsed(value => !value)}
        aria-expanded={!collapsed} aria-label={toggle} title={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'} /></svg>
      </button>
      <span className={styles.notice}>Movimento reduzido ativo no sistema</span>
    </aside>
  );
}
