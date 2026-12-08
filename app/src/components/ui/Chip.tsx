import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './icons';
import styles from './Chip.module.css';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  /** A toggle chip: pressed = selected. Selected is an Ink outline with a check, never a filled block. */
  pressed?: boolean;
}

/**
 * Toggle chip (filters, quick choices, tappable examples). 48 px tall, focus as an outline.
 * Without `pressed` it is a plain action chip (for example «جرّب مثالًا»). DESIGN_SYSTEM.md §5.3.
 */
export function Chip({ pressed, className, children, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      className={[styles.chip, className].filter(Boolean).join(' ')}
      aria-pressed={pressed === undefined ? undefined : pressed}
      {...rest}
    >
      {pressed ? <Icon name="check" size={18} className={styles.check} /> : null}
      {children}
    </button>
  );
}
