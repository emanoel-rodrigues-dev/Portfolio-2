import { SectionHeader } from '../SectionHeader';
import { revealDelay } from '../../utils/revealDelay';
import styles from './Recommendations.module.scss';

const recommendations = [
  {
    name: 'Alysson Chicó',
    role: 'Sênior Java Developer',
    context: 'Liderança técnica no OSP',
    quote:
      'Demonstrou comprometimento, profissionalismo e excelência técnica, buscando entregar soluções de qualidade e agregar valor ao negócio.'
  },
  {
    name: 'Auricio Gomes',
    role: 'Desenvolvedor Full Stack',
    context: 'Mesmo time no projeto OSP',
    quote:
      'Um profissional dedicado, aberto a opiniões e sempre disposto a entender o contexto para discutir melhorias.'
  },
  {
    name: 'Alex Lacerda Ramos',
    role: 'Professor no IFCE',
    context: 'Supervisão acadêmica no ALMA Labs',
    quote:
      'Demonstrou responsabilidade, interesse em aprender e comprometimento com as atividades em projetos de desenvolvimento web.'
  }
];

export function Recommendations() {
  return (
    <section className={styles.recommendations} aria-labelledby="recommendations-title">
      <SectionHeader
        id="recommendations-title"
        eyebrow="Feedbacks recebidos"
        title="Recomendações"
        description="Feedbacks recebidos no LinkedIn sobre entregas, comunicação e evolução técnica."
        aside={
          <a
            className={styles.link}
            href="https://www.linkedin.com/in/emanoel-rodrigues/details/recommendations/"
            target="_blank"
            rel="noreferrer"
          >
            Ver no LinkedIn
            <span className={styles.arrow} aria-hidden="true">&#8599;</span>
          </a>
        }
      />

      <div className={styles.grid}>
        {recommendations.map((recommendation, index) => (
          <figure key={recommendation.name} className={styles.card} data-reveal style={revealDelay(index * 110)}>
            <span className={styles.context}>{recommendation.context}</span>
            <blockquote className={styles.quote}>
              <p>&ldquo;{recommendation.quote}&rdquo;</p>
            </blockquote>
            <figcaption className={styles.author}>
              <strong>{recommendation.name}</strong>
              <span>{recommendation.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
