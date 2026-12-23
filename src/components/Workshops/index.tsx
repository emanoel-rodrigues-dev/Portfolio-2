import { SectionHeader } from '../SectionHeader';
import { revealDelay } from '../../utils/revealDelay';
import styles from './Workshops.module.scss';

const workshops = [
  {
    title: 'Introdução à Programação Web',
    event: 'II Tech Week, IFCE Campus Canindé',
    date: 'Nov 2025',
    description:
      'Fundamentos de HTML, CSS e JavaScript, estruturação de páginas e construção prática de interfaces.',
    image: '/minicursos/tech-week-2025.webp',
    imageAlt: 'Turma do minicurso reunida em frente ao quadro do laboratório de informática'
  },
  {
    title: 'Desenvolvimento Web',
    event: 'TECMAE, EEEP Manuel Abdias Evangelista',
    date: 'Out 2024',
    description:
      'Principais tecnologias para criar sites e aplicações, na mesma escola onde fiz o curso técnico.',
    image: '/minicursos/tecmae-2024.webp',
    imageAlt: 'Turma do minicurso reunida no laboratório de informática da escola'
  },
  {
    title: 'Programação Web na Prática',
    event: 'I Tech Week, IFCE Campus Canindé',
    date: 'Nov 2023',
    description:
      'Fundamentos de HTML, CSS e JavaScript aplicados em uma atividade prática.',
    image: '/minicursos/tech-week-2023.webp',
    imageAlt: 'Aula de CSS com slide projetado no quadro e a turma nos computadores'
  }
];

export function Workshops() {
  return (
    <section className={styles.workshops} id="minicursos" aria-labelledby="minicursos-title">
      <SectionHeader
        id="minicursos-title"
        eyebrow="Compartilhando conhecimento"
        title="Minicursos ministrados"
        description="Aulas de desenvolvimento web que ministrei em eventos de tecnologia."
      />

      <ol className={styles.grid}>
        {workshops.map((workshop, index) => (
          <li key={workshop.title} className={styles.card} data-reveal style={revealDelay(index * 110)}>
            <div className={styles.photo}>
              <img
                src={workshop.image}
                alt={workshop.imageAlt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.content}>
              <span className={styles.event}>{workshop.event}</span>
              <h3 className={styles.title}>{workshop.title}</h3>
              <p className={styles.description}>{workshop.description}</p>
              <span className={styles.date}>{workshop.date}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
