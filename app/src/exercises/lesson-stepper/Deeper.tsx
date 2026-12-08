import type { ReactNode } from 'react';
import { exercises } from '@/i18n/ar';
import styles from './Deeper.module.css';

export interface DeeperProps {
  /** Visible label of the disclosure. Default: «تعمّق أكثر». */
  summary?: string;
  children?: ReactNode;
}

/**
 * Optional depth (progressive disclosure, LEARNING_MODEL.md step 7).
 * Native details/summary: keyboard and screen-reader support built in,
 * works without JavaScript, so use it in MDX without a client directive.
 */
export default function Deeper({ summary, children }: DeeperProps) {
  return (
    <details className={styles.deeper} data-exercise="deeper">
      <summary className={styles.summary}>{summary ?? exercises.stepper.deeper}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
