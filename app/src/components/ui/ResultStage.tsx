import type { CSSProperties, ReactNode } from 'react';
import { SourceTag, type Part, type SourceTagProps } from './Tag';
import styles from './ResultStage.module.css';

export interface ResultStageProps {
  /** What the result is. Exactly one label per result, at the start of the block (CONTENT_GUIDELINES.md §6). */
  source: Omit<SourceTagProps, 'onStage'>;
  children: ReactNode;
  /** Optional caption at the end, for example «الصورة: رسم بالكود من المدرسة» or how a run was made. */
  origin?: ReactNode;
  /** The stage receives a connector: keep a free lane at its end side so the line never crosses the label. */
  linked?: boolean;
  /** Accessible name of the stage region («نتيجة: صفحة مقهى»). */
  label?: string;
}

/**
 * The dark result stage: ONLY behind a fresh result being presented, one per screen, at most 30 % of the first
 * phone screen. Never a page, panel or feedback background. Focus inside switches to the light ring.
 * DESIGN_SYSTEM.md §5.7.
 */
export function ResultStage({ source, children, origin, linked = false, label }: ResultStageProps) {
  return (
    <figure
      className={[styles.stage, linked ? styles.linked : undefined].filter(Boolean).join(' ')}
      data-surface="stage"
      data-connect-lane={linked ? '' : undefined}
      aria-label={label}
    >
      <figcaption className={styles.head}>
        <SourceTag {...source} onStage />
      </figcaption>
      <div className={styles.result}>{children}</div>
      {origin ? <p className={styles.origin}>{origin}</p> : null}
    </figure>
  );
}

export interface ResultFrameProps {
  source?: Omit<SourceTagProps, 'onStage'>;
  children: ReactNode;
  origin?: ReactNode;
}

/** Light result frame (Mist) for cards, tiles, history and before/after: results that are not «fresh». */
export function ResultFrame({ source, children, origin }: ResultFrameProps) {
  return (
    <figure className={styles.frame}>
      {source ? (
        <figcaption className={styles.frameHead}>
          <SourceTag {...source} />
        </figcaption>
      ) : null}
      <div className={styles.result}>{children}</div>
      {origin ? <p className={styles.frameOrigin}>{origin}</p> : null}
    </figure>
  );
}

export interface RegionProps {
  part: Part;
  /** Connector key: the same value as `link` on the SentencePart (or SentenceSlot) that made this region. */
  target: string;
  /** A region the sentence did not fill yet: dashed outline instead of crop-mark corners. */
  empty?: boolean;
  /** Position over an image, in percent of the result: top, inline-end, bottom, inline-start. */
  inset?: string;
  children?: ReactNode;
}

/** Crop-mark brackets around the part of a result a word made (or a dashed empty region for a missing part). */
export function Region({ part, target, empty = false, inset, children }: RegionProps) {
  const style = inset ? ({ inset } as CSSProperties) : undefined;
  return (
    <span
      className={[styles.region, styles[part], empty ? styles.empty : undefined, children ? styles.inline : undefined].filter(Boolean).join(' ')}
      data-target={target}
      style={style}
    >
      {children}
    </span>
  );
}
