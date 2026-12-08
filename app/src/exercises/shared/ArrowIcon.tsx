import styles from './shared.module.css';

export interface ArrowIconProps {
  /** `forward` points to where reading goes next; `back` points to where it came from. */
  direction: 'forward' | 'back';
}

/**
 * Direction-aware arrow. Drawn for left-to-right text and mirrored by CSS on
 * right-to-left pages, so «التالي» points left and «السابق» points right in Arabic.
 * Decorative: the button text carries the meaning.
 */
export function ArrowIcon({ direction }: ArrowIconProps) {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
      data-direction={direction}
    >
      <path
        d={direction === 'forward' ? 'M4 12h15M13 6l6 6-6 6' : 'M20 12H5M11 6l-6 6 6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
