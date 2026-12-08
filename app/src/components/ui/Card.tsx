import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Small line above the content (path name, «حسّن خطوة واحدة»…). */
  overline?: ReactNode;
  /** Makes the whole card one link. Keep one link per card; put secondary actions outside. */
  href?: string;
  /** Element for a static card. */
  as?: 'article' | 'section' | 'div' | 'li';
}

/**
 * Card: white surface, hairline edge, soft elevation. A linked card lifts on hover and shows the focus
 * outline on the whole card. DESIGN_SYSTEM.md §5.4.
 */
export function Card({ overline, href, as = 'article', className, children, ...rest }: CardProps) {
  const body = (
    <>
      {overline ? <p className={styles.overline}>{overline}</p> : null}
      {children}
    </>
  );
  const cls = [styles.card, href ? styles.link : undefined, className].filter(Boolean).join(' ');
  if (href) {
    return (
      <a className={cls} href={href} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {body}
      </a>
    );
  }
  const Tag = as;
  return (
    <Tag className={cls} {...rest}>
      {body}
    </Tag>
  );
}
