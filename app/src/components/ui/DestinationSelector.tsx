import type { ReactNode } from 'react';
import { ButtonLink } from './Button';
import { Icon } from './icons';
import styles from './DestinationSelector.module.css';

export interface Destination {
  id: string;
  title: string;
  /** A small genuine made result (an <img> with alt="") or an icon when no genuine result exists. Never a drawn imitation. */
  thumb: ReactNode;
  /** Where the primary button goes when this destination is chosen. */
  href: string;
  /** Primary button text, at most 3 words («ابدأ بالمواقع»). */
  cta: string;
  /** The example shown when this destination is chosen: a sentence and the result it made (ResultStage). */
  example?: ReactNode;
}

export interface DestinationSelectorProps {
  /** Rendered first in the choice column (the hero question and its sub line). */
  header?: ReactNode;
  /** Visually hidden legend of the radio group. */
  legend: string;
  destinations: Destination[];
  defaultId: string;
  notSure: { title: string; sub?: string; href: string };
  /** Radio group name (unique per page). */
  name?: string;
}

/**
 * The homepage pattern: a 2-column grid of destination tiles (radio buttons), the full-width
 * «ما أعرف من وين أبدأ» row, the primary button for the chosen destination, and its example.
 * Works without JavaScript: CSS :has() shows the chosen example and button (up to 8 destinations).
 * Phones: choice → «ما أعرف…» → button → example. Desktop: choice and button beside the example.
 * DESIGN_SYSTEM.md §5.2.
 */
export function DestinationSelector({ header, legend, destinations, defaultId, notSure, name = 'destination' }: DestinationSelectorProps) {
  return (
    <div className={styles.root}>
      <div className={styles.choose}>
        {header}
        <fieldset className={styles.group}>
          <legend className="visually-hidden">{legend}</legend>
          <div className={styles.grid}>
            {destinations.map((destination) => (
              <label key={destination.id} className={styles.tile}>
                <input className={styles.input} type="radio" name={name} value={destination.id} defaultChecked={destination.id === defaultId} />
                <span className={styles.thumb}>{destination.thumb}</span>
                <span className={styles.title}>{destination.title}</span>
                <span className={styles.badge} aria-hidden="true">
                  <Icon name="check" size={15} />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <a className={styles.notSure} href={notSure.href}>
          <Icon name="notsure" />
          <span className={styles.notSureText}>
            {notSure.title}
            {notSure.sub ? <span className={styles.notSureSub}>{notSure.sub}</span> : null}
          </span>
          <Icon name="chevron" size={20} className={styles.chevron} />
        </a>
      </div>
      <div className={styles.go}>
        {destinations.map((destination) => (
          <ButtonLink key={destination.id} href={destination.href} block className={styles.goButton}>
            {destination.cta}
            <Icon name="next" size={22} />
          </ButtonLink>
        ))}
      </div>
      <div className={styles.examples}>
        {destinations.map((destination) => (
          <div key={destination.id} className={styles.example}>
            {destination.example}
          </div>
        ))}
      </div>
    </div>
  );
}
