import type { ReactNode } from 'react';
import { Icon } from './icons';
import type { Part } from './Tag';
import styles from './Feedback.module.css';

export type FeedbackKind = 'weak' | 'success' | 'info' | 'alert';

export interface FeedbackProps {
  /**
   * weak: something is missing (a «؟» and the missing part's line colour — never red, never «خطأ»).
   * success: names what works and the next step (a check, Ink edge).
   * info: neutral note. alert: a system problem only (copy failed, storage blocked).
   */
  kind: FeedbackKind;
  /** For `weak`: the missing part, which sets the edge and icon colour. */
  part?: Part;
  /** Small line above the message, for example «فحص آلي بسيط». */
  kindLabel?: string;
  children: ReactNode;
}

const icons = { weak: 'notsure', success: 'done', info: 'notsure', alert: 'alert' } as const;

/**
 * Feedback note: immediate, specific, kind, at most 14 words (CONTENT_GUIDELINES.md §10).
 * Announced politely to screen readers (role="status"). DESIGN_SYSTEM.md §5.9.
 */
export function Feedback({ kind, part = 'who', kindLabel, children }: FeedbackProps) {
  const cls = [styles.note, styles[kind], kind === 'weak' ? styles[part] : undefined].filter(Boolean).join(' ');
  return (
    <div className={cls} role="status" data-feedback={kind}>
      <Icon name={icons[kind]} className={styles.icon} />
      <div>
        {kindLabel ? <p className={styles.kindLabel}>{kindLabel}</p> : null}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
