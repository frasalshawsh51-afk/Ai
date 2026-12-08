import { useEffect, useState } from 'react';
import { sheetCopy } from './copy';

export interface BackToLessonProps {
  /** Lesson ids and titles the directory may return to. */
  lessons: Record<string, { title: string; href: string }>;
}

export const FROM_STORAGE_KEY = 'ai-school.tools-from.v1';
/** A visit that came from a lesson keeps its way back for this long inside the directory. */
const KEEP_MS = 30 * 60 * 1000;

function remembered(): string | null {
  try {
    const raw = window.sessionStorage.getItem(FROM_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as { id?: unknown; at?: unknown };
    if (typeof value.id === 'string' && typeof value.at === 'number' && Date.now() - value.at < KEEP_MS) return value.id;
  } catch {
    // Blocked or corrupted storage: no way back to show.
  }
  return null;
}

function remember(id: string | null) {
  try {
    if (id) window.sessionStorage.setItem(FROM_STORAGE_KEY, JSON.stringify({ id, at: Date.now() }));
    else window.sessionStorage.removeItem(FROM_STORAGE_KEY);
  } catch {
    // Storage blocked: the link still shows for this page.
  }
}

/**
 * «ارجع للدرس»: shown on directory pages opened from a lesson
 * (`?from=<lesson-id>`, set by the tool sheet's «البطاقة كاملة»). It names the
 * lesson and stays while the learner moves around the directory (this tab only).
 * The lesson page itself reopens at the step the learner left (step store).
 */
export default function BackToLesson({ lessons }: BackToLessonProps) {
  const [lessonId, setLessonId] = useState<string | null>(null);

  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get('from');
    const id = from && Object.hasOwn(lessons, from) ? from : remembered();
    if (id && Object.hasOwn(lessons, id)) {
      remember(id);
      setLessonId(id);
    }
  }, [lessons]);

  const lesson = lessonId ? lessons[lessonId] : undefined;
  if (!lesson) return null;

  return (
    <>
      <div className="pf-back" data-back-to-lesson={lessonId}>
        <a className="pf-back__link" href={lesson.href}>
          <span aria-hidden="true" className="pf-back__arrow">
            →
          </span>
          <span>
            {sheetCopy.backToLessonNamed} {lesson.title}
          </span>
        </a>
        <button
          type="button"
          className="pf-back__hide"
          aria-label={`${sheetCopy.hideBack} ${lesson.title}`}
          onClick={() => {
            remember(null);
            setLessonId(null);
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="pf-back__spacer" aria-hidden="true" />
    </>
  );
}
