import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { exercises, formatSplit } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import styles from './BeforeAfter.module.css';

export interface BeforeAfterProps {
  /** Named slot `before`: the weaker version (picture or static sketch, nothing focusable inside). */
  before?: ReactNode;
  /** Named slot `after`: the stronger version, same size as `before`. */
  after?: ReactNode;
  /** Text alternative of each side, shown under the comparison (required: the pictures are hidden from screen readers). */
  beforeText: string;
  afterText: string;
  /**
   * `slider` (default): a real range input reveals «قبل» from the start side.
   * `toggle`: one side at a time; use it when the two sides differ in content,
   * because a slider would cut two different pictures into a misleading mix.
   */
  mode?: 'slider' | 'toggle';
  /** Optional short notes inside the picture, one per side (8 words or fewer). */
  beforeNote?: string;
  afterNote?: string;
}

type Shown = 'before' | 'after';
const t = exercises.beforeAfter;

/**
 * Before-and-after comparison. The slider is a native range input (arrows,
 * Home, End, Page keys), it follows the page direction (in Arabic «قبل» sits on
 * the right), and two buttons jump to «قبل» or «بعد». Without JavaScript both
 * versions are shown one under the other with their labels.
 */
export default function BeforeAfter({ before, after, beforeText, afterText, mode = 'slider', beforeNote, afterNote }: BeforeAfterProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [split, setSplit] = useState(50);
  const [shown, setShown] = useState<Shown>('before');
  const [animate, setAnimate] = useState(false);

  const isSlider = mode === 'slider';
  const visible: Shown | 'both' = isSlider ? (split >= 100 ? 'before' : split <= 0 ? 'after' : 'both') : shown;

  function show(side: Shown) {
    if (isSlider) {
      setAnimate(true);
      setSplit(side === 'before' ? 100 : 0);
    } else {
      setShown(side);
    }
  }

  return (
    <figure
      className={styles.root}
      data-exercise="before-after"
      data-mode={mode}
      data-ready={ready ? 'true' : 'false'}
      data-visible={visible}
      data-animate={animate ? 'true' : undefined}
      style={{ '--split': `${split}%` } as CSSProperties}
      aria-labelledby={`${baseId}-caption`}
    >
      <div className={styles.stage} aria-hidden="true">
        <div className={`${styles.layer} ${styles.after}`} data-layer="after" hidden={!isSlider && ready && shown !== 'after' ? true : undefined}>
          <span className={styles.tag}>{t.after}</span>
          {afterNote ? <span className={styles.note}>{afterNote}</span> : null}
          {after}
        </div>
        <div className={`${styles.layer} ${styles.before}`} data-layer="before" hidden={!isSlider && ready && shown !== 'before' ? true : undefined}>
          <span className={styles.tag}>{t.before}</span>
          {beforeNote ? <span className={styles.note}>{beforeNote}</span> : null}
          {before}
        </div>
        {isSlider ? <span className={styles.divider} /> : null}
      </div>

      <div className={styles.controls}>
        {isSlider ? (
          <div className={styles.sliderRow}>
            <label htmlFor={`${baseId}-range`} className={styles.sliderLabel}>
              {t.slider}
            </label>
            <input
              id={`${baseId}-range`}
              className={styles.range}
              type="range"
              min={0}
              max={100}
              step={1}
              value={split}
              disabled={!ready}
              aria-valuetext={formatSplit(split)}
              onChange={(event) => {
                setAnimate(false);
                setSplit(Number(event.currentTarget.value));
              }}
            />
          </div>
        ) : null}
        <div className={styles.toggle} role="group" aria-label={t.show}>
          {(['before', 'after'] as const).map((side) => (
            <button
              key={side}
              type="button"
              className={styles.toggleButton}
              aria-pressed={visible === side}
              disabled={!ready}
              onClick={() => show(side)}
            >
              {side === 'before' ? t.before : t.after}
            </button>
          ))}
        </div>
      </div>

      <figcaption id={`${baseId}-caption`} className={styles.caption}>
        <span className="visually-hidden">{t.description} </span>
        <span className={styles.captionLine} data-side="before">
          <strong>{t.before}:</strong> {beforeText}
        </span>
        <span className={styles.captionLine} data-side="after">
          <strong>{t.after}:</strong> {afterText}
        </span>
      </figcaption>
    </figure>
  );
}
