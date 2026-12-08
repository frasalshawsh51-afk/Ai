import type { SVGProps } from 'react';

/**
 * Design-system icons (24 px grid, 1.75 stroke, round caps and joins, currentColor, no fills).
 * Drawn right-to-left: «next» points left. Icons that point a direction carry `data-icon-dir`,
 * and base.css mirrors them on left-to-right pages. Decorative: the text next to them carries the meaning.
 */
type IconName = 'check' | 'done' | 'next' | 'back' | 'notsure' | 'alert' | 'file' | 'try' | 'tool' | 'chevron';

const paths: Record<IconName, string> = {
  check: 'M5.5 12.5l4.2 4.2L18.5 8',
  done: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.7 2.7L16 9.8',
  next: 'M19 12H5M11 6l-6 6 6 6',
  back: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M14.5 6l-6 6 6 6',
  notsure: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.5 9.6a2.5 2.5 0 1 0-3.5 2.3c.6.3 1 .9 1 1.6v.6M12 17.2h.01',
  alert: 'M12 4l9 16H3zM12 10v4.5M12 17.3h.01',
  file: 'M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8zM10 3v5H5',
  try: 'M8 5v14M6.5 5h3M6.5 19h3M20 9.5h-8M20 14.5h-5',
  tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8V20h3.2l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
};

const directional: ReadonlySet<IconName> = new Set<IconName>(['next', 'back', 'chevron']);

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      data-icon-dir={directional.has(name) ? '' : undefined}
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}
