import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { exercises, formatResumed, formatStep } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { ArrowIcon } from '../shared/ArrowIcon';
import { saveStep, useLessonSteps } from './step-progress';
import styles from './LessonStepper.module.css';

/** The seven steps of the learning model, in order (learning/LEARNING_MODEL.md §1). */
export const STEP_KEYS = ['result', 'idea', 'tool', 'try', 'improve', 'apply', 'deeper'] as const;
export type StepKey = (typeof STEP_KEYS)[number];

/** Steps that are never required to finish a lesson. */
const OPTIONAL_STEPS: ReadonlySet<StepKey> = new Set<StepKey>(['apply', 'deeper']);
/** «أعرف هذا» jumps from the first three steps to the practice step. */
const SKIPPABLE_STEPS: ReadonlySet<StepKey> = new Set<StepKey>(['result', 'idea', 'tool']);

/**
 * Each step arrives as a named slot from MDX: `<div slot="try">…</div>`.
 * A step without content is left out, and the count follows («الخطوة 3 من 6»).
 */
export type LessonStepperProps = {
  /** Lesson id used to save the reached step on this device. */
  lessonId: string;
  /** Offer «أعرف هذا، وديني للتمرين» on steps 1–3 (lessons after the first in a path). */
  allowSkip?: boolean;
} & Partial<Record<StepKey, ReactNode>>;

const t = exercises.stepper;

/**
 * The lesson frame: one step at a time, back and next, the position in words,
 * and the reached step saved locally. Without JavaScript every step is shown
 * in order, as a normal page.
 */
export default function LessonStepper(props: LessonStepperProps) {
  const { lessonId, allowSkip = false } = props;
  const steps = STEP_KEYS.filter((key) => props[key] != null).map((key) => ({ key, content: props[key] }));
  const total = steps.length;
  const ready = useHydrated();
  const saved = useLessonSteps(lessonId);
  const [chosen, setChosen] = useState<number | null>(null);
  const headings = useRef<Array<HTMLHeadingElement | null>>([]);
  const focusPending = useRef(false);
  const baseId = useId();

  const savedIndex = saved && saved.total === total ? saved.current : 0;
  const index = Math.min(chosen ?? savedIndex, Math.max(total - 1, 0));
  const reached = Math.max(index, saved && saved.total === total ? saved.reached : 0);
  const resumed = ready && chosen === null && savedIndex > 0;
  const practiceIndex = steps.findIndex((step) => step.key === 'apply');
  const nextStep = steps[index + 1];

  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    headings.current[index]?.focus();
  }, [index]);

  function go(target: number) {
    const to = Math.min(Math.max(target, 0), total - 1);
    saveStep(lessonId, to, total);
    if (to === index) {
      headings.current[to]?.focus();
      setChosen(to);
      return;
    }
    focusPending.current = true;
    setChosen(to);
  }

  if (total === 0) return null;

  return (
    <div
      className={styles.root}
      data-exercise="lesson-stepper"
      data-ready={ready ? 'true' : 'false'}
      data-step={ready ? steps[index]?.key : undefined}
      style={{ '--steps': String(total) } as CSSProperties}
    >
      <ol className={styles.track} aria-label={t.label}>
        {steps.map((step, i) => {
          const state = !ready ? 'static' : i === index ? 'current' : i <= reached ? 'done' : 'upcoming';
          return (
            <li key={step.key} className={styles.trackItem} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
              <span className={styles.trackLabel}>{t.steps[step.key]}</span>
            </li>
          );
        })}
      </ol>

      {resumed ? (
        <div className={styles.resume}>
          <p className={styles.resumeText}>{formatResumed(index + 1)}</p>
          <Button variant="secondary" onClick={() => go(0)}>
            {t.restart}
          </Button>
        </div>
      ) : null}

      {steps.map((step, i) => {
        const headingId = `${baseId}-step-${step.key}`;
        return (
          <section
            key={step.key}
            className={styles.step}
            data-step={step.key}
            aria-labelledby={headingId}
            hidden={ready && i !== index}
          >
            <h2
              id={headingId}
              className={styles.stepHeading}
              tabIndex={-1}
              ref={(element) => {
                headings.current[i] = element;
              }}
            >
              <span className={styles.stepCount}>{formatStep(i + 1, total)}</span>
              <span className="visually-hidden">: </span>
              <span className={styles.stepName}>
                {t.steps[step.key]}
                {OPTIONAL_STEPS.has(step.key) ? <span className={styles.optional}>{t.optional}</span> : null}
              </span>
            </h2>
            <div className={styles.stepBody}>{step.content}</div>
          </section>
        );
      })}

      <div className={styles.nav}>
        {index > 0 ? (
          <Button variant="secondary" onClick={() => go(index - 1)} disabled={!ready}>
            <ArrowIcon direction="back" />
            {t.back}
          </Button>
        ) : null}
        {allowSkip && practiceIndex > index && SKIPPABLE_STEPS.has(steps[index]?.key ?? 'apply') ? (
          <Button variant="secondary" onClick={() => go(practiceIndex)} disabled={!ready}>
            {t.skip}
          </Button>
        ) : null}
        {nextStep ? (
          <Button className={styles.next} onClick={() => go(index + 1)} disabled={!ready}>
            {`${t.nextPrefix}: ${t.steps[nextStep.key]}`}
            <ArrowIcon direction="forward" />
          </Button>
        ) : (
          <p className={styles.last}>{t.last}</p>
        )}
      </div>
    </div>
  );
}
