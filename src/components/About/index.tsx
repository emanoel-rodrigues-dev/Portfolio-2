import { useState } from 'react';
import styles from './About.module.scss';
import { SectionHeader } from '../SectionHeader';
import { revealDelay } from '../../utils/revealDelay';

export function About() {
  const [isPeaky, setIsPeaky] = useState(false);

  return (
    <section className={styles.about} id="sobre" aria-labelledby="sobre-title">
      <div className={styles.grid}>
        <div className={styles.textContent}>
          <SectionHeader id="sobre-title" title="Sobre Mim" />
          <div className={styles.description} data-reveal style={revealDelay(100)}>
            <p>Sou <span className={styles.highlight}>Desenvolvedor Full Stack</span> com 3 anos de experiência em projetos reais de produção, atuando do front-end ao back-end com foco em qualidade, performance e escalabilidade.</p>
            <p>No front-end, trabalho com <span className={styles.goldHighlight}>React.js, Next.js, Angular e TypeScript</span>, criando SPAs responsivas e cross-browser com Design Systems e boas práticas de UI/UX.</p>
            <p>No back-end, desenvolvo com Java e Spring Boot, APIs RESTful, integração com MySQL e Firebase, Docker e Git. Sou graduado em Análise e Desenvolvimento de Sistemas e graduando em Redes de Computadores.</p>
          </div>
          <div className={styles.rolesGrid}>
            <div className={styles.roleCard} data-reveal style={revealDelay(150)}>
              <span className={styles.roleTitle}>Full Stack</span>
              <span className={styles.roleSubtitle}>React, Angular & Java</span>
            </div>
            <div className={styles.roleCard} data-reveal style={revealDelay(230)}>
              <span className={styles.roleTitle}>Qualidade</span>
              <span className={styles.roleSubtitle}>Testes & Performance</span>
            </div>
          </div>
        </div>

        <div className={styles.imageContent} data-reveal="scale">
          <div className={styles.imageWrapper}>
            <div className={styles.toggleWrapper} role="group" aria-label="Estilo da foto">
              <span
                className={`${styles.toggleIndicator} ${isPeaky ? styles.indicatorRight : ''}`}
                aria-hidden="true"
              ></span>
              <button
                type="button"
                className={`${styles.toggleBtn} ${!isPeaky ? styles.btnActive : ''}`}
                aria-pressed={!isPeaky}
                onClick={() => setIsPeaky(false)}
              >
                Estilo Profissional
              </button>
              <button
                type="button"
                className={`${styles.toggleBtn} ${isPeaky ? styles.btnActive : ''}`}
                aria-pressed={isPeaky}
                onClick={() => setIsPeaky(true)}
              >
                Estilo Peaky
              </button>
            </div>
            <div className={styles.imageContainer}>
              <div className={styles.borderEffect} aria-hidden="true"></div>
              <div className={styles.imageOverflow}>
                <img
                  alt="Emanoel Rodrigues - Profissional"
                  className={`${styles.photo} ${!isPeaky ? styles.photoActive : styles.photoInactive}`}
                  src="/Emanoel-Novo.jpeg"
                  width={1538}
                  height={2046}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  alt="Emanoel Rodrigues - Peaky Blinders"
                  className={`${styles.photo} ${isPeaky ? styles.photoActive : styles.photoInactive}`}
                  src="/Emanoel-Novo-Peaky.png"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.cornerTL} aria-hidden="true"></div>
              <div className={styles.cornerTR} aria-hidden="true"></div>
              <div className={styles.cornerBL} aria-hidden="true"></div>
              <div className={styles.cornerBR} aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
