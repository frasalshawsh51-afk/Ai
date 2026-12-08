import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

/** `primary`: the one cobalt action of a screen. `quiet`: secondary actions. `secondary` = `quiet` (kept for existing code). */
export type ButtonVariant = 'primary' | 'quiet' | 'secondary';

function classes(variant: ButtonVariant, block: boolean, className?: string) {
  return [styles.button, variant === 'primary' ? styles.primary : styles.quiet, block ? styles.block : undefined, className]
    .filter(Boolean)
    .join(' ');
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Full width (the single primary action at the bottom of a phone screen). */
  block?: boolean;
}

/**
 * Design component (foundation). Stateless, styled by tokens only.
 * Works in static Astro pages (zero JS) and inside React islands. DESIGN_SYSTEM.md §5.1.
 */
export function Button({ variant = 'primary', block = false, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={classes(variant, block, className)} {...rest} />;
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  block?: boolean;
  href: string;
}

/** A link that looks like a button (navigation: «ابدأ بالمواقع»). Same anatomy and states as Button. */
export function ButtonLink({ variant = 'primary', block = false, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={classes(variant, block, className)} {...rest}>
      {children}
    </a>
  );
}
