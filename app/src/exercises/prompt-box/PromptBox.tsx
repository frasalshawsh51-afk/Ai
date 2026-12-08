import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ui } from '@/i18n/ar';
import { copyText } from '@/lib/clipboard';
import { useHydrated } from '@/lib/hydration';
import styles from './PromptBox.module.css';

export interface PromptBoxProps {
  /** Visible label of the text field. */
  label: string;
  /** Prompt the learner starts from. */
  initial: string;
  rows?: number;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

/**
 * Interactive exercise: an editable prompt the learner adapts, then copies.
 * Without JavaScript the text is still visible and editable; the buttons
 * stay disabled until the island hydrates.
 */
export default function PromptBox({ label, initial, rows = 5 }: PromptBoxProps) {
  const fieldId = useId();
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState<CopyStatus>('idle');
  const ready = useHydrated();

  async function handleCopy() {
    setStatus((await copyText(value)) ? 'copied' : 'failed');
  }

  function handleReset() {
    setValue(initial);
    setStatus('idle');
  }

  const message = status === 'copied' ? ui.promptBox.copied : status === 'failed' ? ui.promptBox.copyFailed : '';

  return (
    <div className={styles.root} data-exercise="prompt-box" data-ready={ready ? 'true' : 'false'}>
      <label className={styles.label} htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        id={fieldId}
        className={styles.field}
        dir="auto"
        rows={rows}
        spellCheck={false}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setStatus('idle');
        }}
      />
      <div className={styles.actions}>
        <Button onClick={handleCopy} disabled={!ready}>
          {ui.promptBox.copy}
        </Button>
        <Button variant="secondary" onClick={handleReset} disabled={!ready || value === initial}>
          {ui.promptBox.reset}
        </Button>
      </div>
      <p className={styles.status} role="status">
        {message}
      </p>
    </div>
  );
}
