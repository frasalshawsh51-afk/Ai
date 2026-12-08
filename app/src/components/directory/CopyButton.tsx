import { copyText } from '@/lib/clipboard';
import { useHydrated } from '@/lib/hydration';

export interface CopyButtonProps {
  text: string;
  /** Visible label (short). */
  label: string;
  /** Extra words for screen readers, e.g. «الأمر». */
  hidden?: string;
  onResult: (ok: boolean) => void;
}

/** A copy button that reports the result to the caller's status line. */
export function CopyButton({ text, label, hidden, onResult }: CopyButtonProps) {
  const ready = useHydrated();
  return (
    <button
      type="button"
      className="pf-btn pf-btn--small pf-copy"
      disabled={!ready}
      data-copy={text}
      onClick={async () => onResult(await copyText(text))}
    >
      {label}
      {hidden ? <span className="visually-hidden"> {hidden}</span> : null}
    </button>
  );
}
