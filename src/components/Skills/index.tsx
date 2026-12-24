import { SectionHeader } from '../SectionHeader';
import { revealDelay } from '../../utils/revealDelay';
import styles from './Skills.module.scss';

const skills = [
  {
    category: "React & Ecossistema",
    items: ["React.js", "Next.js", "Hooks customizados", "Context API", "Redux", "Styled Components", "React Query"]
  },
  {
    category: "Angular & Ecossistema",
    items: ["Angular", "Angular CLI", "RxJS", "Formulários reativos", "Lazy loading"]
  },
  {
    category: "Linguagens & UI",
    items: ["JavaScript", "TypeScript", "HTML5 semântico", "CSS3", "SCSS", "Tailwind CSS", "Programação funcional", "UI/UX"]
  },
  {
    category: "Back-end & Dados",
    items: ["Java", "Spring Boot", "Python", "Django", "FastAPI", "APIs RESTful", "MySQL", "PostgreSQL", "Supabase", "Firebase"]
  },
  {
    category: "Qualidade & Web",
    items: ["Jest", "Jasmine", "Karma", "Vitest", "Playwright", "WebSocket"]
  },
  {
    category: "DevOps, Metodologias & IA",
    items: ["Docker", "Git/GitHub", "Scrum", "Kanban", "Desenvolvimento com IA"]
  }
];

const principles = [
  {
    id: "01.",
    title: "Aprendizado Rápido",
    description: "Capacidade comprovada de absorver novas stacks e aplicá-las em produção com autonomia."
  },
  {
    id: "02.",
    title: "Qualidade em Produção",
    description: "Code review, testes e performance como parte natural da entrega."
  },
  {
    id: "03.",
    title: "Visão de Produto",
    description: "Colaboração próxima com designers, POs e engenharia para resolver problemas reais de negócio."
  }
];

export function Skills() {
  return (
    <section className={styles.skillsSection} id="habilidades" aria-labelledby="habilidades-title">
      <div className={styles.skillsContainer}>
        <SectionHeader id="habilidades-title" title="Habilidades" />
        <div className={styles.skillsList}>
          {skills.map((skillGroup, index) => (
            <div key={skillGroup.category} className={styles.skillGroup} data-reveal style={revealDelay((index % 2) * 90)}>
              <h3 className={styles.skillCategory}>{skillGroup.category}</h3>
              <ul className={styles.skillTags}>
                {skillGroup.items.map(item => (
                  <li key={item} className={styles.skillTag}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <aside className={styles.principlesContainer} aria-labelledby="principios-title" data-reveal="right">
        <h2 id="principios-title" className={styles.principlesTitle}>Princípios de Engenharia</h2>
        <ul className={styles.principlesList}>
          {principles.map(principle => (
            <li key={principle.id} className={styles.principleItem}>
              <span className={styles.principleId}>{principle.id}</span>
              <div>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleDesc}>{principle.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.stamp} aria-hidden="true">
          <span>Qualidade<br/>Garantida<br/>Desde 2024</span>
        </div>
      </aside>
    </section>
  );
}
