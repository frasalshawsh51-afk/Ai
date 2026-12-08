import { useId, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { exercises, formatFound } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { SourceLabel, type Source } from '../shared/SourceLabel';
import styles from './PromptCompare.module.css';

export interface CompareSide {
  /** Column title, for example «الطلب الأول» or «بدون الملف». */
  title: string;
  /** The request as it was sent (Arabic prompts are shown right-to-left). */
  request?: string;
  /** Files in the project folder, when the request is the same on both sides and the folder differs. */
  setup?: string[];
  /** The result, shown exactly as stored or as written for the simulation. */
  output: string;
  /** Required: a real stored run or a labelled simulation (CONTENT_GUIDELINES.md §6). */
  source: Source;
  /** One factual line under the result. */
  note?: string;
}

export interface CompareMark {
  id: string;
  /** What the learner can mark as «changed». */
  text: string;
  /** True when it really is a difference between the two results. */
  correct: boolean;
  /** Immediate feedback, 14 words or fewer: specific and kind. */
  feedback: string;
}

export interface PromptCompareProps {
  /** Two sides: the vague (or weaker) one first, on the start side. */
  sides: [CompareSide, CompareSide];
  /** Legend of the marking task. */
  question: string;
  marks: CompareMark[];
  /** Shown when every real difference is marked. */
  done: string;
  /** Shown after two marks that are not differences. */
  hint?: string;
  /** One line about fictional project data, shown once with «بيانات تدريبية». */
  trainingData?: string;
  /** Optional «كيف انصنعت؟» text about how the results were made. */
  howMade?: string;
  /** Heading level of the side titles (the stepper uses h2, so lessons use 3). */
  headingLevel?: 3 | 4;
}

const t = exercises.compare;
/** Long requests show this many lines on narrow screens until expanded. */
const SHORT_LINES = 3;

/**
 * Stored text is shown exactly. Only the direction changes: `code` runs
 * (backticks included) are isolated left-to-right so they do not scramble
 * inside Arabic lines.
 */
function isolateCode(text: string): ReactNode[] {
  return text.split(/(`[^`\n]+`)/).map((part, index) =>
    index % 2 === 1 ? (
      <bdi key={index} dir="ltr" className={styles.codeRun}>
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

/**
 * Prompt comparison exercise: two requests and their results side by side
 * (stacked in narrow frames), then the learner marks what changed and gets
 * immediate, specific feedback. Without JavaScript both sides stay readable
 * and the differences are listed instead of the marking task.
 */
export default function PromptCompare({ sides, question, marks, done, hint, trainingData, howMade, headingLevel = 3 }: PromptCompareProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [checked, setChecked] = useState<ReadonlySet<string>>(() => new Set());
  const [misses, setMisses] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [expanded, setExpanded] = useState<ReadonlySet<number>>(() => new Set());
  const [announcement, setAnnouncement] = useState('');

  const targets = marks.filter((mark) => mark.correct);
  const found = targets.filter((mark) => checked.has(mark.id)).length;
  const complete = found === targets.length && targets.length > 0;
  const Heading = headingLevel === 4 ? 'h4' : 'h3';

  function toggle(mark: CompareMark, on: boolean) {
    const next = new Set(checked);
    if (on) next.add(mark.id);
    else next.delete(mark.id);
    setChecked(next);
    if (!on) {
      setAnnouncement('');
      return;
    }
    if (!mark.correct) setMisses((count) => count + 1);
    const nowFound = targets.filter((target) => next.has(target.id)).length;
    setAnnouncement(mark.correct && nowFound === targets.length ? `${mark.feedback} ${done}` : mark.feedback);
  }

  function reveal() {
    setRevealed(true);
    setAnnouncement(done);
  }

  return (
    <section className={styles.root} data-exercise="prompt-compare" data-ready={ready ? 'true' : 'false'} data-complete={complete || revealed ? 'true' : 'false'}>
      {trainingData ? (
        <p className={styles.training}>
          <span className={styles.tag}>{exercises.source.trainingData}</span> {trainingData}
        </p>
      ) : null}

      <div className={styles.sides}>
        {sides.map((side, sideIndex) => {
          const titleId = `${baseId}-side-${sideIndex}`;
          const lines = side.request?.split('\n') ?? [];
          const collapsible = ready && lines.length > SHORT_LINES;
          const isExpanded = expanded.has(sideIndex);
          return (
            <article key={titleId} className={styles.side} aria-labelledby={titleId} data-side={sideIndex === 0 ? 'first' : 'second'}>
              <Heading id={titleId} className={styles.sideTitle}>
                {side.title}
              </Heading>
              {side.setup ? (
                <div className={styles.part}>
                  <p className={styles.partLabel}>{t.setup}</p>
                  <ul className={styles.files}>
                    {side.setup.map((file) => (
                      <li key={file}>
                        <code>{file}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {side.request ? (
                <div className={styles.part}>
                  <p className={styles.partLabel}>{t.request}</p>
                  <div
                    className={styles.request}
                    dir="rtl"
                    lang="ar"
                    data-collapsible={collapsible ? 'true' : 'false'}
                    data-expanded={isExpanded ? 'true' : 'false'}
                    id={`${titleId}-request`}
                  >
                    {lines.map((line, lineIndex) => (
                      <span key={lineIndex} className={lineIndex < SHORT_LINES ? styles.line : `${styles.line} ${styles.extraLine}`}>
                        {isolateCode(line)}
                      </span>
                    ))}
                  </div>
                  {collapsible ? (
                    <button
                      type="button"
                      className={styles.more}
                      aria-expanded={isExpanded}
                      aria-controls={`${titleId}-request`}
                      onClick={() => {
                        const next = new Set(expanded);
                        if (isExpanded) next.delete(sideIndex);
                        else next.add(sideIndex);
                        setExpanded(next);
                      }}
                    >
                      {isExpanded ? t.hideFullRequest : t.showFullRequest}
                    </button>
                  ) : null}
                </div>
              ) : null}
              <div className={styles.part} data-part="output">
                <p className={styles.partLabel}>{t.result}</p>
                <SourceLabel source={side.source} />
                <div className={styles.output} dir="rtl" lang="ar">
                  {isolateCode(side.output)}
                </div>
                {side.note ? <p className={styles.note}>{side.note}</p> : null}
              </div>
            </article>
          );
        })}
      </div>

      {howMade ? (
        <details className={styles.howMade}>
          <summary>{t.howMade}</summary>
          <p>{howMade}</p>
        </details>
      ) : null}

      <fieldset className={styles.marks} disabled={!ready}>
        <legend className={styles.legend}>{question}</legend>
        <ul className={styles.markList}>
          {marks.map((mark) => {
            const inputId = `${baseId}-mark-${mark.id}`;
            const feedbackId = `${inputId}-feedback`;
            const isChecked = checked.has(mark.id);
            const showRevealed = revealed && mark.correct && !isChecked;
            const state = isChecked ? (mark.correct ? 'correct' : 'rethink') : showRevealed ? 'revealed' : 'idle';
            return (
              <li key={mark.id} className={styles.mark} data-state={state} data-mark={mark.id}>
                <div className={styles.markRow}>
                  <input
                    id={inputId}
                    className={styles.checkbox}
                    type="checkbox"
                    checked={isChecked}
                    aria-describedby={state === 'idle' ? undefined : feedbackId}
                    onChange={(event) => toggle(mark, event.currentTarget.checked)}
                  />
                  <label htmlFor={inputId} className={styles.markText}>
                    {mark.text}
                  </label>
                </div>
                {state === 'idle' ? null : (
                  <p id={feedbackId} className={styles.feedback} data-kind={state}>
                    {state === 'correct' ? (
                      <span className={styles.icon} aria-hidden="true">
                        ✓
                      </span>
                    ) : null}
                    {state === 'revealed' ? <span className={styles.revealedTag}>{t.revealedTag}</span> : null}
                    <span>{mark.feedback}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className={styles.summary}>
        <p className={styles.count} data-found={found} data-total={targets.length}>
          {complete || revealed ? done : formatFound(found, targets.length)}
        </p>
        {hint && misses >= 2 && !complete && !revealed ? <p className={styles.hint}>{hint}</p> : null}
        {!complete && !revealed ? (
          <Button variant="secondary" onClick={reveal} disabled={!ready}>
            {t.reveal}
          </Button>
        ) : null}
      </div>

      <p className="visually-hidden" role="status">
        {announcement}
      </p>

      <div className={styles.noScript}>
        <p>{t.noScript}</p>
        <p className={styles.legend}>{t.answers}</p>
        <ul>
          {targets.map((mark) => (
            <li key={mark.id}>{mark.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
