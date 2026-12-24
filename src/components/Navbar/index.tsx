import { useState, useEffect, type CSSProperties } from 'react';
import styles from './Navbar.module.scss';
import { useActiveSection } from '../../hooks/useActiveSection';

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'minicursos', label: 'Minicursos' },
  { id: 'contato', label: 'Contato' },
];

const sectionIds = links.map((link) => link.id);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  const closeMenu = () => setIsOpen(false);

  // Bloqueia o scroll quando o menu estiver aberto; fecha com Esc ou quando a tela
  // passa para a largura de desktop, onde não há botão para fechá-lo
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) return;

    const desktop = window.matchMedia('(min-width: 768px)');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const onWiden = () => {
      if (desktop.matches) setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onWiden);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onWiden);
    };
  }, [isOpen]);

  // Fundo sólido só depois de sair do topo
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setIsScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled || isOpen ? styles.scrolled : ''}`} aria-label="Principal">
      <div className={styles.container}>
        <a className={styles.logo} href="#hero" onClick={closeMenu}>
          ER <span className={styles.logoSub}>Developments</span>
        </a>

        <button
          type="button"
          className={`${styles.menuButton} ${isOpen ? styles.open : ''}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          aria-controls="nav-links"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        <div
          className={`${styles.scrim} ${isOpen ? styles.scrimVisible : ''}`}
          onClick={closeMenu}
          aria-hidden="true"
        ></div>

        <div id="nav-links" className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          {links.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={closeMenu}
              className={active === link.id ? styles.current : undefined}
              aria-current={active === link.id ? 'location' : undefined}
              style={{ '--i': index } as CSSProperties}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
