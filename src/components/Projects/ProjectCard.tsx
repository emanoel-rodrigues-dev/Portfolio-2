import { useId, useState } from 'react';
import { useProjectPreview } from './useProjectPreview';
import styles from './Projects.module.scss';
import { revealDelay } from '../../utils/revealDelay';

interface ProjectCardProps {
  revealIndex?: number;
  project: {
    category: string;
    title: string;
    kind: string;
    period?: string;
    image?: string;
    imageWebp?: string;
    imageAlt?: string;
    description: string;
    role: string;
    outcome: string;
    tags: string[];
    demoUrl?: string;
    codeUrl?: string;
  };
}

function ExpandIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 3 21 3 21 9"></polyline>
      <polyline points="9 21 3 21 3 15"></polyline>
      <line x1="21" y1="3" x2="14" y2="10"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
  );
}

export function ProjectCard({ project, revealIndex = 0 }: ProjectCardProps) {
  const { trigger, dialog, open, close, onClose, mounted } = useProjectPreview();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const previewTitleId = useId();
  const imageAlt = project.imageAlt ?? `Tela do projeto ${project.title}`;

  return (
    <article className={styles.projectCard} data-reveal style={revealDelay(revealIndex * 120)}>
      {project.image && (
        <>
          <button
            type="button"
            ref={trigger}
            data-layer="case"
            className={`${styles.mediaFrame} ${isImageLoaded ? styles.mediaFrameLoaded : ''}`}
            onClick={open}
            aria-label={`Ampliar imagem do projeto ${project.title}`}
          >
            <span data-layer="surface">
              <picture>
                {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                <img
                  src={project.image}
                  alt={imageAlt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setIsImageLoaded(true)}
                />
              </picture>
            </span>
            <span className={styles.mediaIcon} aria-hidden="true">
              <ExpandIcon />
            </span>
          </button>

          <dialog
            ref={dialog}
            className={styles.previewDialog}
            aria-labelledby={previewTitleId}
            data-zoom={isZoomed || undefined}
            onClose={() => {
              setIsZoomed(false);
              onClose();
            }}
            onCancel={event => {
              event.preventDefault();
              close();
            }}
            onClick={(event) => {
              // Clique fora do conteúdo (no backdrop) fecha
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className={styles.previewInner}>
              <div className={styles.previewHeader}>
                <div>
                  <span className={styles.previewCategory}>{project.category}</span>
                  <h3 id={previewTitleId}>{project.title}</h3>
                </div>
                <button
                  type="button"
                  autoFocus
                  className={styles.previewClose}
                  onClick={close}
                  aria-label="Fechar imagem ampliada"
                >
                  <span aria-hidden="true"></span>
                </button>
              </div>
              {mounted && (
                <picture onClick={() => setIsZoomed(zoomed => !zoomed)}>
                  {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                  <img src={project.image} alt={imageAlt} width={1600} height={900} decoding="async" />
                </picture>
              )}
              <button
                type="button"
                className={styles.previewZoom}
                aria-pressed={isZoomed}
                onClick={() => setIsZoomed(zoomed => !zoomed)}
              >
                {isZoomed ? 'Ver inteira' : 'Aproximar'}
              </button>
            </div>
          </dialog>
        </>
      )}

      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <span className={styles.category}>{project.category}</span>
          <div className={styles.metaGroup}>
            {project.period && <span className={styles.period}>{project.period}</span>}
            <span className={styles.kind}>{project.kind}</span>
          </div>
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <dl className={styles.caseInfo}>
          <div className={styles.caseItem}>
            <dt className={styles.caseLabel}>Atuação</dt>
            <dd>{project.role}</dd>
          </div>
          <div className={styles.caseItem}>
            <dt className={styles.caseLabel}>Entrega</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>
        <ul className={styles.tags} aria-label="Tecnologias">
          {project.tags.map(tag => (
            <li key={tag} className={styles.tag}>{tag}</li>
          ))}
        </ul>
        {(project.demoUrl || project.codeUrl) && (
          <div className={styles.links}>
            {project.demoUrl && (
              <a
                className={styles.demoLink}
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver demonstração do ${project.title} (abre em nova aba)`}
              >
                Ver demonstração
                <span aria-hidden="true">&#8599;</span>
              </a>
            )}
            {project.codeUrl && (
              <a
                className={styles.codeLink}
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Código do ${project.title} no GitHub (abre em nova aba)`}
              >
                Código
                <span aria-hidden="true">&#8599;</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
