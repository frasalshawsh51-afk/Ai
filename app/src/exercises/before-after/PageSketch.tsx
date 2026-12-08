import styles from './PageSketch.module.css';

export interface PageSketchProps {
  /** Text of the top of a page: name, one line, and the button. */
  title: string;
  text: string;
  button: string;
}

/**
 * A static sketch of the top of a page, drawn with tokens only (no image, no
 * brand). Used as comparison material; it has nothing focusable on purpose:
 * the «button» is a picture of a button. Use without a client directive.
 */
export default function PageSketch({ title, text, button }: PageSketchProps) {
  return (
    <div className={styles.sketch} data-sketch="page">
      <span className={styles.bar} />
      <span className={styles.title}>{title}</span>
      <span className={styles.text}>{text}</span>
      <span className={styles.button}>{button}</span>
    </div>
  );
}
