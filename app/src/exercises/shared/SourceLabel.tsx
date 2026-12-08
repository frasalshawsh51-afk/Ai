import { exercises } from '@/i18n/ar';
import styles from './shared.module.css';

/**
 * Where a shown result comes from (CONTENT_GUIDELINES.md §6).
 * Every block that shows a result starts with exactly one of these, in text.
 */
export type Source =
  /** A stored output that a real tool produced. */
  | { kind: 'real'; tool: string; model: string; date: string; runId?: string }
  /** Content we wrote to show a representative behaviour. */
  | { kind: 'simulation'; note?: string }
  /** Assembled by our own code from the learner's input or a local template. */
  | { kind: 'template'; note?: string };

const t = exercises.source;

export function SourceLabel({ source, trainingData = false, kindText }: { source: Source; trainingData?: boolean; kindText?: string }) {
  return (
    <div className={styles.source} data-source={source.kind} data-run-id={source.kind === 'real' ? source.runId : undefined}>
      <p className={styles.sourceKind}>
        <span>{kindText ?? (source.kind === 'real' ? t.real : source.kind === 'simulation' ? t.simulation : t.template)}</span>
        {trainingData ? <span className={styles.sourceTag}>{t.trainingData}</span> : null}
      </p>
      {source.kind === 'real' ? (
        <dl className={styles.sourceMeta}>
          <div>
            <dt>{t.tool}</dt>
            <dd>
              <bdi>{source.tool}</bdi>
            </dd>
          </div>
          <div>
            <dt>{t.model}</dt>
            <dd>
              <bdi lang="en" dir="ltr">
                {source.model}
              </bdi>
            </dd>
          </div>
          <div>
            <dt>{t.date}</dt>
            <dd>{source.date}</dd>
          </div>
        </dl>
      ) : (
        <p className={styles.sourceNote}>
          {source.note ?? (source.kind === 'simulation' ? t.simulationNote : t.templateNote)}
        </p>
      )}
    </div>
  );
}
