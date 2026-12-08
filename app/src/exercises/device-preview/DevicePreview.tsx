import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { exercises, formatDevice } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { SourceLabel, type Source } from '../shared/SourceLabel';
import { ideasExhibitionPage } from './sample-page';
import styles from './DevicePreview.module.css';

export type Device = 'phone' | 'desktop';

export interface DevicePreviewProps {
  /** Accessible name of the frame, e.g. «صفحة معرض الأفكار، بيانات تدريبية». */
  title: string;
  /** The page as an HTML document (shown with srcdoc, scripts off). Default: the sample page. */
  html?: string;
  /** Or a same-site URL of a stored page (used instead of html). */
  src?: string;
  /** Which view opens first. */
  initial?: Device;
  /** Where the page comes from; default: a sample page we wrote. */
  source?: Source;
}

const DEVICES: Record<Device, { width: number; height: number }> = {
  phone: { width: 390, height: 700 },
  desktop: { width: 1280, height: 800 },
};

const t = exercises.device;

/**
 * Shows the same page at phone and desktop widths. The frame really is 390 or
 * 1280 CSS pixels wide (so the page's own media queries apply) and is scaled
 * down to fit. Scripts inside the page never run (sandbox).
 */
export default function DevicePreview({ title, html = ideasExhibitionPage, src, initial = 'phone', source }: DevicePreviewProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [device, setDevice] = useState<Device>(initial);
  const [available, setAvailable] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const viewport = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return undefined;
    // The content box of the viewport, minus the frame's own border (two sides).
    const measure = () => {
      const style = getComputedStyle(element);
      const padding = Number.parseFloat(style.paddingInlineStart) + Number.parseFloat(style.paddingInlineEnd);
      setAvailable(Math.max(0, element.clientWidth - padding - 2));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const size = DEVICES[device];
  const scale = available ? Math.min(1, available / size.width) : 1;
  const scaled = ready && available !== null;
  const deviceName = device === 'phone' ? t.phone : t.desktop;

  function choose(next: Device) {
    setDevice(next);
    const nextScale = available ? Math.min(1, available / DEVICES[next].width) : 1;
    setAnnouncement(formatDevice(next === 'phone' ? t.phone : t.desktop, DEVICES[next].width, nextScale));
  }

  return (
    <figure
      className={styles.root}
      data-exercise="device-preview"
      data-device={device}
      data-ready={ready ? 'true' : 'false'}
      aria-labelledby={`${baseId}-caption`}
    >
      <SourceLabel source={source ?? { kind: 'template', note: t.sampleNote }} />
      <div className={styles.switch} role="group" aria-label={t.switchLabel}>
        {(['phone', 'desktop'] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={styles.switchButton}
            aria-pressed={device === item}
            aria-controls={`${baseId}-frame`}
            disabled={!ready}
            onClick={() => choose(item)}
          >
            {item === 'phone' ? t.phone : t.desktop}{' '}
            <span className={styles.width}>{DEVICES[item].width}</span>
          </button>
        ))}
      </div>

      <div ref={viewport} className={styles.viewport}>
        <div
          className={styles.frame}
          data-scaled={scaled ? 'true' : 'false'}
          style={
            scaled
              ? ({ width: `${size.width * scale}px`, height: `${size.height * scale}px`, '--scale': String(scale) } as CSSProperties)
              : undefined
          }
        >
          <iframe
            id={`${baseId}-frame`}
            className={styles.iframe}
            title={title}
            sandbox=""
            loading="lazy"
            width={size.width}
            height={size.height}
            {...(src ? { src } : { srcDoc: html })}
          />
        </div>
      </div>

      <figcaption id={`${baseId}-caption`} className={styles.caption}>
        <span>{title}</span>
        <span className={styles.size}>{formatDevice(deviceName, size.width, scaled ? scale : 1)}</span>
        <span className={styles.noScript}>{t.noScript}</span>
      </figcaption>
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </figure>
  );
}
