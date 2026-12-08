import { formatStep } from '@/i18n/ar';
import styles from './Progress.module.css';

export interface ProgressProps {
  /** Current step, 1-based. */
  current: number;
  total: number;
  /** Visible words; defaults to «الخطوة 4 من 7». */
  label?: string;
}

/**
 * Lesson progress: the words «الخطوة 4 من 7» plus segments that fill from the start side
 * (right in Arabic). Done = Ink, now = Cobalt (taller), to do = Pewter (≥ 3:1 on every light surface).
 * The segments are decorative; the words carry the information. DESIGN_SYSTEM.md §5.10.
 */
export function Progress({ current, total, label }: ProgressProps) {
  const text = label ?? formatStep(current, total);
  return (
    <div className={styles.progress}>
      <p className={styles.text}>{text}</p>
      <ol className={styles.bar} aria-hidden="true">
        {Array.from({ length: total }, (_, index) => {
          const step = index + 1;
          const state = step < current ? styles.done : step === current ? styles.now : undefined;
          return <li key={step} className={state} />;
        })}
      </ol>
    </div>
  );
}
