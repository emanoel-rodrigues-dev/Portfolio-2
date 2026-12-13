import styles from './Hero.module.scss';
import { StaggeredText } from '../ReactBits/StaggeredText';

const resume = {
  href: '/curriculo-resumido.pdf',
  download: 'Emanoel_Rodrigues.pdf',
  label: 'Baixar currículo',
  detail: 'Versão principal',
};

function DownloadIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  );
}

export function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bgImage} aria-hidden="true"></div>
      <div className={styles.bgGradient} aria-hidden="true"></div>

      <div className={styles.content}>
        <p className={`${styles.subtitle} ${styles.step1}`}>React, Angular, TypeScript, Java e Spring Boot</p>
        <StaggeredText
          as="h1"
          text="Emanoel Rodrigues"
          className={styles.title}
          wordClassName={styles.titleWord}
          startDelay={260}
          stepDelay={38}
        />
        <span className={styles.divider} aria-hidden="true"></span>
        <p className={`${styles.description} ${styles.step2}`}>
          Desenvolvedor Full Stack com 3 anos de experiência em produção, graduado em Análise e Desenvolvimento de Sistemas e graduando em Redes de Computadores.<br />{' '}
          <span className={styles.descriptionHighlight}>
            Atuação full stack com React, Angular, Next.js, TypeScript, Java, Spring Boot e APIs REST.
          </span>
        </p>

        <div className={`${styles.actionButtons} ${styles.step3}`}>
          <a
            className={styles.resumeBtn}
            href={resume.href}
            download={resume.download}
            aria-label="Baixar currículo"
          >
            <DownloadIcon />
            <span className={styles.resumeText}>
              <span>{resume.label}</span>
              <small>{resume.detail}</small>
            </span>
          </a>
          <div className={styles.secondaryActions}>
            <a className={styles.btn} href="https://github.com/emanoel-rodrigues-dev" target="_blank" rel="noreferrer">GitHub</a>
            <a className={styles.btn} href="https://www.linkedin.com/in/emanoel-rodrigues" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className={styles.btn} href="#contato">Contato</a>
          </div>
        </div>
      </div>

      <a className={styles.scrollCue} href="#sobre" aria-label="Ir para a seção Sobre">
        <span className={styles.scrollTrack} aria-hidden="true">
          <span className={styles.scrollDot}></span>
        </span>
      </a>
    </section>
  );
}
