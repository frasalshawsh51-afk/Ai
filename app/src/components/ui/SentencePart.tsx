import type { HTMLAttributes, ReactNode } from 'react';
import type { Part } from './Tag';
import styles from './SentencePart.module.css';

export interface SentenceProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  /** Text equivalent of the connector lines, for screen readers (always rendered, no JavaScript needed). */
  description?: string;
}

/**
 * The learner's own sentence: Noto Naskh Arabic (IBM Plex Sans italic on English pages), large, like writing.
 * End it with <SentenceTail caret>last word</SentenceTail> so the caret never wraps alone. DESIGN_SYSTEM.md §5.5.
 */
export function Sentence({ children, description, className, ...rest }: SentenceProps) {
  return (
    <>
      <p className={[styles.sentence, className].filter(Boolean).join(' ')} {...rest}>
        {children}
      </p>
      {description ? <p className={['connect-desc', 'visually-hidden'].join(' ')}>{description}</p> : null}
    </>
  );
}

/** The last word (or part) of the sentence, kept on one line with the blinking cobalt caret. */
export function SentenceTail({ children, caret = true }: { children: ReactNode; caret?: boolean }) {
  return (
    <span className={styles.tail}>
      {children}
      {caret ? <span className={styles.caret} aria-hidden="true" /> : null}
    </span>
  );
}

export interface SentencePartProps {
  part: Part;
  children: ReactNode;
  /** Connector key: the same value as `target` on the Region it made. */
  link?: string;
  /** The part whose line is drawn first (phones draw only one line). */
  active?: boolean;
  /** Present but not tinted on phones (colour budget: one tint, one line colour per phone screen). */
  quietOnPhone?: boolean;
  /** Draw without tint (a present part that is not being discussed). */
  quiet?: boolean;
}

/** A marked part of the sentence: tint behind the words, a 2 px underline in the part's line colour. */
export function SentencePart({ part, children, link, active = false, quietOnPhone = false, quiet = false }: SentencePartProps) {
  const cls = [styles.part, quiet ? styles.quiet : styles[part], quietOnPhone ? styles.quietOnPhone : undefined].filter(Boolean).join(' ');
  return (
    <mark
      className={cls}
      data-part={part}
      data-link={link}
      data-active={active ? '' : undefined}
      data-phone-quiet={quietOnPhone ? '' : undefined}
    >
      {children}
    </mark>
  );
}

export interface SentenceSlotProps {
  part: Part;
  /** The question that names the missing part: «لمن؟». */
  children: ReactNode;
  link?: string;
  active?: boolean;
}

/** A missing part: a dashed slot in the part's line colour, linked by a dashed line to an empty region. */
export function SentenceSlot({ part, children, link, active = false }: SentenceSlotProps) {
  return (
    <span className={[styles.slot, styles[`slot-${part}`]].join(' ')} data-part={part} data-link={link} data-missing="" data-active={active ? '' : undefined}>
      <span className={styles.slotText}>{children}</span>
    </span>
  );
}
