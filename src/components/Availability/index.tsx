import styles from './Availability.module.scss';

export function Availability() {
  return (
    <section className={styles.availability} aria-labelledby="availability-title" data-reveal="scale">
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          <span className={styles.statusDot} aria-hidden="true"></span>
          Novos desafios
        </span>
        <h2 id="availability-title" className={styles.title}>Aberto a oportunidades</h2>
        <p className={styles.description}>
          Disponível para oportunidades profissionais e projetos sob demanda como
          Desenvolvedor Full Stack, com foco em produtos web, sistemas corporativos
          e aplicações em produção.
        </p>
        <ul className={styles.tags} aria-label="Áreas de interesse">
          <li>Full Stack</li>
          <li>Produtos Web</li>
          <li>Sistemas Corporativos</li>
        </ul>
      </div>

      <div className={styles.actions}>
        <a className={styles.primaryAction} href="#contato">Conversar</a>
        <a
          className={styles.secondaryAction}
          href="https://www.linkedin.com/in/emanoel-rodrigues"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
