import styles from './Footer.module.scss';
import { revealDelay } from '../../utils/revealDelay';

export function Footer() {
  return (
    <footer className={styles.footer} id="contato">
      <div className={styles.container}>
        <h2 className={styles.title} data-reveal>Entre em Contato</h2>
        <p className={styles.quote} data-reveal style={revealDelay(100)}>
          "A inteligência é uma coisa preciosa, não é mesmo? Frequentemente chega tarde demais." — Peaky Blinders
        </p>

        <div className={styles.contactInfo} data-reveal style={revealDelay(180)}>
          <div className={styles.contactGroup}>
            <span className={styles.contactLabel}>Email Profissional</span>
            <a className={styles.contactLink} href="mailto:contato@emanoelrodrigues.dev">
              contato@emanoelrodrigues.dev
            </a>
          </div>
          <div className={styles.contactGroup}>
            <span className={styles.contactLabel}>Telefone / WhatsApp</span>
            <a 
              className={styles.contactLink} 
              href="https://wa.me/5588981283896" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              (88) 9 8128-3896
            </a>
          </div>
        </div>

        <div className={styles.socialLinks} data-reveal style={revealDelay(240)}>
          <a className={styles.socialLink} href="https://github.com/emanoel-rodrigues-dev" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className={styles.socialLink} href="https://www.linkedin.com/in/emanoel-rodrigues" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

        <div className={styles.copyright}>
          © {new Date().getFullYear()} Emanoel Rodrigues. Crafted with focus and precision.
        </div>
      </div>
    </footer>
  );
}
