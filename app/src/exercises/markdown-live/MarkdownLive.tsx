import { useDeferredValue, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { exercises } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { downloadText } from '../shared/download';
import { PREVIEW_LIMIT, parseBlocks } from './markdown';
import { MarkdownPreview } from './MarkdownPreview';
import { projectBrief } from './starters';
import styles from './MarkdownLive.module.css';

export interface MarkdownLiveProps {
  /** File name used for the label and the download. */
  fileName?: string;
  /** Starter document. Default: the PROJECT_BRIEF example of «معرض الأفكار». */
  initial?: string;
  /** Show the «بيانات تدريبية» line (the default starter is training data). */
  trainingData?: boolean;
  /** Rule-based coaching on each finished line (context-markdown.md screen 4.1). */
  coach?: boolean;
  /** Markdown «#» becomes this heading level plus the offset, so the page outline stays intact. */
  headingOffset?: number;
}

type View = 'text' | 'preview';
type CoachKey = keyof typeof exercises.markdown.coach;

const t = exercises.markdown;

/** The rule that applies to a line the learner just finished (only `#`, `-` and spaces are taught). */
function coachLine(line: string): CoachKey | null {
  if (/^#{1,6}[^#\s]/.test(line)) return 'headingSpace';
  if (/^#{1,6}\s+\S/.test(line)) return 'heading';
  if (/^-[^\s-]/.test(line)) return 'ruleSpace';
  if (/^-\s+\S/.test(line)) return 'rule';
  return null;
}

/**
 * Markdown editor with a live, safe preview. Text and preview sit side by side
 * when there is room; on phones a «النص / الشكل» switch shows one at a time.
 * Without JavaScript the starter document is shown rendered under the editor.
 */
export default function MarkdownLive({ fileName = 'PROJECT_BRIEF.md', initial = projectBrief, trainingData = true, coach = false, headingOffset = 2 }: MarkdownLiveProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [text, setText] = useState(initial);
  const [view, setView] = useState<View>('text');
  const [status, setStatus] = useState('');
  const [coachKey, setCoachKey] = useState<CoachKey | null>(null);
  const progress = useRef({ heading: false, rule: false, done: false });
  const editor = useRef<HTMLTextAreaElement | null>(null);
  const pendingSelection = useRef<[number, number] | null>(null);
  const initialLines = useMemo(() => new Set(initial.split('\n').map((line) => line.trim())), [initial]);

  const deferred = useDeferredValue(text);
  const tooLong = deferred.length > PREVIEW_LIMIT;
  const blocks = useMemo(() => parseBlocks(tooLong ? deferred.slice(0, PREVIEW_LIMIT) : deferred), [deferred, tooLong]);

  const editorId = `${baseId}-editor`;
  const previewId = `${baseId}-preview`;
  const coachId = `${baseId}-coach`;

  function runCoach(next: string, caret: number) {
    if (!coach) return;
    const before = next.slice(0, caret);
    if (!before.endsWith('\n')) return;
    const finished = before.slice(0, -1).split('\n').pop()?.trim() ?? '';
    if (!finished || initialLines.has(finished)) return;
    const key = coachLine(finished);
    if (!key) return;
    if (key === 'heading') progress.current.heading = true;
    if (key === 'rule') progress.current.rule = true;
    if (progress.current.heading && progress.current.rule && !progress.current.done) {
      progress.current.done = true;
      setCoachKey('done');
      return;
    }
    setCoachKey(key);
  }

  // Place the caret (or select the inserted word) right after React writes the new value,
  // before the learner's next key press can land somewhere else.
  useLayoutEffect(() => {
    const selection = pendingSelection.current;
    const element = editor.current;
    if (!selection || !element) return;
    pendingSelection.current = null;
    element.focus();
    element.setSelectionRange(selection[0], selection[1]);
  }, [text]);

  function replaceText(next: string, selectionStart: number, selectionEnd = selectionStart) {
    pendingSelection.current = [selectionStart, selectionEnd];
    setText(next);
    setStatus('');
  }

  /** «# عنوان» and «- قاعدة» start a new line; «**مهم**» wraps the selection. */
  function insertSnippet(kind: 'heading' | 'rule' | 'strong') {
    const element = editor.current;
    const start = element?.selectionStart ?? text.length;
    const end = element?.selectionEnd ?? text.length;
    if (kind === 'strong') {
      const selected = text.slice(start, end) || t.strongWord;
      const next = `${text.slice(0, start)}**${selected}**${text.slice(end)}`;
      replaceText(next, start + 2, start + 2 + selected.length);
      return;
    }
    const marker = kind === 'heading' ? '# ' : '- ';
    const word = kind === 'heading' ? t.headingWord : t.ruleWord;
    const lineEnd = text.indexOf('\n', end) === -1 ? text.length : text.indexOf('\n', end);
    const lineStart = text.lastIndexOf('\n', start - 1) + 1;
    const lineEmpty = text.slice(lineStart, lineEnd).trim() === '';
    const insertAt = lineEmpty ? lineStart : lineEnd;
    const prefix = lineEmpty ? '' : '\n';
    const next = `${text.slice(0, insertAt)}${prefix}${marker}${word}${text.slice(lineEmpty ? lineEnd : insertAt)}`;
    const wordStart = insertAt + prefix.length + marker.length;
    replaceText(next, wordStart, wordStart + word.length);
  }

  function download() {
    setStatus(downloadText(fileName, text, 'text/markdown') ? t.downloaded : t.downloadFailed);
  }

  function reset() {
    setText(initial);
    setCoachKey(null);
    progress.current = { heading: false, rule: false, done: false };
    setStatus(t.restored);
  }

  return (
    <div className={styles.root} data-exercise="markdown-live" data-ready={ready ? 'true' : 'false'} data-view={view}>
      {trainingData ? (
        <p className={styles.training}>
          <span className={styles.tag}>{exercises.source.trainingData}</span> {t.trainingNote}
        </p>
      ) : null}

      <div className={styles.toolbar}>
        <div className={styles.snippets} role="group" aria-label={t.snippetsLabel}>
          <button type="button" className={styles.chip} disabled={!ready} onMouseDown={(event) => event.preventDefault()} onClick={() => insertSnippet('heading')}>
            <span dir="ltr">#</span> {t.headingWord}
          </button>
          <button type="button" className={styles.chip} disabled={!ready} onMouseDown={(event) => event.preventDefault()} onClick={() => insertSnippet('rule')}>
            <span dir="ltr">-</span> {t.ruleWord}
          </button>
          <button type="button" className={styles.chip} disabled={!ready} onMouseDown={(event) => event.preventDefault()} onClick={() => insertSnippet('strong')}>
            <span dir="ltr">**</span>
            {t.strongWord}
            <span dir="ltr">**</span>
          </button>
        </div>
        <div className={styles.viewSwitch} role="group" aria-label={t.viewLabel}>
          {(['text', 'preview'] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={styles.viewButton}
              aria-pressed={view === item}
              aria-controls={item === 'text' ? editorId : previewId}
              disabled={!ready}
              onClick={() => setView(item)}
            >
              {item === 'text' ? t.textView : t.previewView}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.panes}>
        <div className={styles.editorPane} data-pane="text">
          <label htmlFor={editorId} className={styles.paneLabel}>
            {t.editorLabel}{' '}
            <bdi dir="ltr" className={styles.fileName}>
              {fileName}
            </bdi>
          </label>
          <textarea
            id={editorId}
            ref={editor}
            className={styles.editor}
            dir="auto"
            spellCheck={false}
            rows={18}
            value={text}
            aria-describedby={coach ? coachId : undefined}
            onChange={(event) => {
              const element = event.currentTarget;
              setText(element.value);
              setStatus('');
              runCoach(element.value, element.selectionStart);
            }}
          />
          <p className={styles.privacy}>{t.privacy}</p>
          {coach ? (
            <p id={coachId} className={styles.coach} role="status" data-coach={coachKey ?? undefined}>
              {coachKey ? (
                <>
                  <span className={styles.coachLabel}>{exercises.source.autoCheck}</span> {t.coach[coachKey]}
                </>
              ) : null}
            </p>
          ) : null}
        </div>

        <section className={styles.previewPane} id={previewId} data-pane="preview" aria-labelledby={`${previewId}-label`}>
          <p id={`${previewId}-label`} className={styles.paneLabel}>
            {t.previewLabel}
          </p>
          <p className={styles.noScript}>{t.noScript}</p>
          {tooLong ? <p className={styles.privacy}>{t.tooLong}</p> : null}
          <div className={styles.rendered} data-rendered="true">
            <MarkdownPreview blocks={blocks} headingOffset={headingOffset} />
          </div>
        </section>
      </div>

      <div className={styles.actions}>
        <Button onClick={download} disabled={!ready}>
          {t.download} <bdi dir="ltr">({fileName})</bdi>
        </Button>
        <Button variant="secondary" onClick={reset} disabled={!ready || text === initial}>
          {t.reset}
        </Button>
      </div>
      <p className={styles.status} role="status">
        {status}
      </p>
    </div>
  );
}
