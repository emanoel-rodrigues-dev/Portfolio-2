import type { CSSProperties } from 'react';

/** Inline style that staggers a [data-reveal] element by `ms` milliseconds. */
export const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;
