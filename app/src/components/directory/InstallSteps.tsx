import { useEffect, useId, useState } from 'react';
import { useHydrated } from '@/lib/hydration';
import { CopyButton } from './CopyButton';
import { installCopy as t } from './copy';
import { linkify } from './linkify';
import { shortAddress, type InstallEntry, type InstallStep, type InstallView, type OsId } from './tool-model';

export interface InstallStepsProps {
  install: Pick<InstallView, 'os' | 'shared'>;
  /** Heading level for the system names inside the section. */
  headingLevel?: 3 | 4;
}

function detectOs(): OsId | null {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const text = `${nav.userAgentData?.platform ?? ''} ${navigator.platform ?? ''} ${navigator.userAgent}`.toLowerCase();
  if (/iphone|ipad|android/.test(text) || (/mac/.test(text) && navigator.maxTouchPoints > 1)) return 'phone';
  if (/mac/.test(text)) return 'mac';
  if (/win/.test(text)) return 'windows';
  if (/linux|cros/.test(text)) return 'linux';
  return null;
}

function Step({ step, onCopied }: { step: InstallStep; onCopied: (ok: boolean) => void }) {
  if (step.kind === 'command') {
    return (
      <div className="pf-cmd" data-command={step.text}>
        <div className="pf-cmd__row">
          <code className="pf-code" lang="en">
            {step.text}
          </code>
          <CopyButton text={step.text} label={t.copy} hidden={t.copyCommand.replace(t.copy, '').trim()} onResult={onCopied} />
        </div>
        {step.note ? (
          <p className="pf-cmd__note" lang="en" dir="ltr">
            {step.note}
          </p>
        ) : null}
        {step.alt ? (
          <div className="pf-cmd__row pf-cmd__alt">
            <span className="pf-cmd__or">{t.or}:</span>
            <code className="pf-code" lang="en">
              {step.alt}
            </code>
            <CopyButton text={step.alt} label={t.copy} hidden={t.copyCommand.replace(t.copy, '').trim()} onResult={onCopied} />
          </div>
        ) : null}
      </div>
    );
  }
  if (step.kind === 'link') {
    return (
      <p className="pf-cmd__text">
        <a href={step.text} rel="noopener noreferrer" lang="en" dir="ltr">
          {shortAddress(step.text)}
        </a>
        {step.note ? (
          <span className="pf-cmd__note" lang="en" dir="ltr">
            {' '}
            ({step.note})
          </span>
        ) : null}
      </p>
    );
  }
  return (
    <p className="pf-cmd__text" lang="en" dir="ltr">
      {linkify(step.text)}
    </p>
  );
}

function Entry({ entry, onCopied }: { entry: InstallEntry; onCopied: (ok: boolean) => void }) {
  const label = t.keys[entry.key] ?? entry.key;
  return (
    <div className="pf-install__entry" data-install-key={entry.key}>
      <p className="pf-install__label">{label}</p>
      {entry.steps.length > 1 ? (
        <ol className="pf-install__steps">
          {entry.steps.map((step, index) => (
            <li key={index}>
              <Step step={step} onCopied={onCopied} />
            </li>
          ))}
        </ol>
      ) : entry.steps[0] ? (
        <Step step={entry.steps[0]} onCopied={onCopied} />
      ) : null}
    </div>
  );
}

/**
 * Install steps per operating system, with copy buttons. Commands are shown
 * exactly as in tools.json. Without JavaScript every system is listed; with
 * JavaScript the learner's system is picked and the others are one tap away.
 */
export default function InstallSteps({ install, headingLevel = 3 }: InstallStepsProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [os, setOs] = useState<OsId | null>(null);
  const [detected, setDetected] = useState(false);
  const [status, setStatus] = useState('');
  const Heading = headingLevel === 4 ? 'h4' : 'h3';
  const systems = install.os;

  useEffect(() => {
    const found = detectOs();
    const available = systems.find((item) => item.id === found);
    setOs(available ? available.id : (systems[0]?.id ?? null));
    setDetected(Boolean(available));
  }, [systems]);

  const chosen = ready && systems.length > 1 ? os : null;
  const onCopied = (ok: boolean) => setStatus(ok ? t.copied : t.copyFailed);
  const hasPlaceholder = [...systems.flatMap((item) => item.entries), ...install.shared].some((entry) =>
    entry.steps.some((step) => step.text.includes('<project-folder>')),
  );

  return (
    <div className="pf-install" data-ready={ready ? 'true' : 'false'} data-os={chosen ?? 'all'}>
      {ready && systems.length > 1 ? (
        <div className="pf-install__chooser" role="group" aria-labelledby={`${baseId}-os`}>
          <p id={`${baseId}-os`} className="pf-filters__label">
            {t.osLegend}
          </p>
          <ul className="pf-chips">
            {systems.map((item) => (
              <li key={item.id}>
                <button type="button" className="pf-chip" aria-pressed={chosen === item.id} data-os-choice={item.id} onClick={() => setOs(item.id)}>
                  {t.os[item.id]}
                </button>
              </li>
            ))}
          </ul>
          {detected ? <p className="pf-hint">{t.detected}</p> : null}
        </div>
      ) : null}

      {systems.map((item) => (
        <div key={item.id} className="pf-install__os" data-os-panel={item.id} hidden={chosen !== null && chosen !== item.id}>
          <Heading className="pf-install__os-name">{t.os[item.id]}</Heading>
          {item.entries.map((entry) => (
            <Entry key={entry.key} entry={entry} onCopied={onCopied} />
          ))}
        </div>
      ))}

      {install.shared.length > 0 ? (
        <div className="pf-install__os" data-os-panel="shared">
          {systems.length > 0 ? <Heading className="pf-install__os-name">{t.everyOs}</Heading> : null}
          {install.shared.map((entry) => (
            <Entry key={entry.key} entry={entry} onCopied={onCopied} />
          ))}
        </div>
      ) : null}

      {hasPlaceholder ? <p className="pf-hint">{t.placeholder}</p> : null}
      <p className="pf-status" role="status">
        {status}
      </p>
    </div>
  );
}
