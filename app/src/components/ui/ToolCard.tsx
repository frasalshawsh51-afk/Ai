import type { ReactNode } from 'react';
import { Icon } from './icons';
import styles from './ToolCard.module.css';

export interface ToolFact {
  /** The question a beginner asks: «ماذا يفعل؟», «متى تستخدمه؟», «هل يحتاج حسابًا؟», «العمر». */
  label: string;
  value: ReactNode;
  /** false: the fact waits for verification and shows the dashed «[يُؤكَّد]» marker instead of a value. */
  verified?: boolean;
}

export interface ToolCardProps {
  /** Tool name in Latin, isolated left-to-right («Claude Code»). */
  name: string;
  /** Where it is used in the school («بناء المواقع»). */
  context?: string;
  facts: ToolFact[];
  /** «آخر تحقق: 8 ديسمبر 2026، من الموقع الرسمي» — required for facts that change often. */
  checked: ReactNode;
  /** One primary action and at most one quiet action (Button / ButtonLink). */
  actions?: ReactNode;
  /** Text for the unverified marker; defaults to «[يُؤكَّد]». */
  unverifiedLabel?: string;
}

/**
 * Tool card shell: facts from research/tools/tools.json (never typed by hand), each with its check date.
 * DESIGN_SYSTEM.md §5.11.
 */
export function ToolCard({ name, context, facts, checked, actions, unverifiedLabel = '[يُؤكَّد]' }: ToolCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.head}>
        <span className={styles.mark}>
          <Icon name="tool" />
        </span>
        <div>
          <h3 className={styles.name}>
            <bdi dir="ltr" lang="en">
              {name}
            </bdi>
          </h3>
          {context ? <p className={styles.context}>{context}</p> : null}
        </div>
      </header>
      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt>{fact.label}</dt>
            <dd>{fact.verified === false ? <span className={styles.unverified}>{unverifiedLabel}</span> : fact.value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.checked}>{checked}</p>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </article>
  );
}
