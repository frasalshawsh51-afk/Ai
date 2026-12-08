import type { ReactNode } from 'react';
import { Icon } from './icons';
import styles from './Tag.module.css';

export type Part = 'what' | 'who' | 'style';

export interface TagProps {
  children: ReactNode;
  /** The sentence part this tag names («ماذا», «لمن», «الأسلوب»). */
  part?: Part;
  /** Present in the learner's sentence: shows a check. */
  checked?: boolean;
  /** Missing from the sentence: a dashed tag («لمن؟»). */
  missing?: boolean;
  /** Tinted (only the active part on a phone screen — colour budget, DESIGN_SYSTEM.md §2.3). */
  tinted?: boolean;
}

/** Part tag: the text cue that names each part, so colour is never the only signal. DESIGN_SYSTEM.md §5.5. */
export function Tag({ children, part, checked = false, missing = false, tinted = false }: TagProps) {
  const cls = [styles.tag, missing ? styles.missing : undefined, part && (tinted || missing) ? styles[part] : undefined]
    .filter(Boolean)
    .join(' ');
  return (
    <span className={cls} data-part={part}>
      {checked ? <Icon name="check" size={16} /> : null}
      {children}
    </span>
  );
}

export type SourceKind = 'real' | 'simulation' | 'template';

export interface SourceTagProps {
  kind: SourceKind;
  /** The visible words: «نتيجة حقيقية», «محاكاة مُعدّة», «من قالب داخل المدرسة» (strings live with the content). */
  label: string;
  /** Real results only: tool, model and date, shown as «— الأداة، النموذج، التاريخ». Each is isolated left-to-right. */
  tool?: string;
  model?: string;
  /** ISO date such as 2026-12-08 (never breaks at its hyphens). */
  date?: string;
  /** Inside the dark result stage. */
  onStage?: boolean;
}

/**
 * Source label: what a result is. Real = solid square marker + text (the metadata may wrap);
 * prepared simulation = dashed pill; school template = dotted pill. Words always carry the meaning.
 * DESIGN_SYSTEM.md §5.8.
 */
export function SourceTag({ kind, label, tool, model, date, onStage = false }: SourceTagProps) {
  const meta = [tool, model, date].filter((value): value is string => Boolean(value));
  const cls = [styles.source, styles[kind], onStage ? styles.onStage : undefined].filter(Boolean).join(' ');
  return (
    <span className={cls} data-source-kind={kind}>
      <span className={styles.kind}>{label}</span>
      {kind === 'real' && meta.length > 0 ? (
        <>
          {' '}
          <span className={styles.meta}>
            {'— '}
            {meta.map((value, index) => (
              <span key={value}>
                <bdi dir="ltr" className={styles.nowrap}>
                  {value}
                </bdi>
                {index < meta.length - 1 ? '، ' : ''}
              </span>
            ))}
          </span>
        </>
      ) : null}
    </span>
  );
}
