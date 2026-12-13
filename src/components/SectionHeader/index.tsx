import type { ReactNode } from 'react';
import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  id?: string;
  title: string;
  eyebrow?: string;
  description?: ReactNode;
  align?: 'start' | 'center';
  aside?: ReactNode;
}

export function SectionHeader({ id, title, eyebrow, description, align = 'start', aside }: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${align === 'center' ? styles.center : ''}`} data-reveal>
      <div className={styles.text}>
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h2 id={id} className={styles.title}>
          <span className={styles.rule} aria-hidden="true"></span>
          {title}
        </h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </header>
  );
}
