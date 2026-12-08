/**
 * Local learning progress.
 * No account, no server, no database: one versioned JSON value in localStorage.
 * Framework-agnostic; the React binding is ./react.ts.
 *
 * If storage is blocked or full, progress still works for the current visit
 * (kept in memory) and is lost on reload.
 */

export const PROGRESS_STORAGE_KEY = 'ai-school.progress.v1';

export interface LessonProgress {
  readonly completedAt: string;
}

export interface ProgressState {
  readonly version: 1;
  readonly lessons: Readonly<Record<string, LessonProgress>>;
}

const EMPTY: ProgressState = Object.freeze({ version: 1, lessons: Object.freeze({}) });

const listeners = new Set<() => void>();
let snapshot: ProgressState = EMPTY;
let snapshotRaw: string | null | undefined;
let memoryOnly = false;

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parse(raw: string | null): ProgressState {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (isRecord(value) && value.version === 1 && isRecord(value.lessons)) {
      const lessons: Record<string, LessonProgress> = {};
      for (const [id, entry] of Object.entries(value.lessons)) {
        if (isRecord(entry) && typeof entry.completedAt === 'string') {
          lessons[id] = { completedAt: entry.completedAt };
        }
      }
      return { version: 1, lessons };
    }
  } catch {
    // Corrupted value: start again with empty progress.
  }
  return EMPTY;
}

/** Current progress. Returns the same object until the stored value changes. */
export function getProgress(): ProgressState {
  const store = storage();
  if (memoryOnly || !store) return snapshot;
  let raw: string | null;
  try {
    raw = store.getItem(PROGRESS_STORAGE_KEY);
  } catch {
    return snapshot;
  }
  if (raw !== snapshotRaw) {
    snapshotRaw = raw;
    snapshot = parse(raw);
  }
  return snapshot;
}

/** Progress during static rendering: always empty (the build knows nothing about the learner). */
export function getServerProgress(): ProgressState {
  return EMPTY;
}

function commit(next: ProgressState): void {
  snapshot = next;
  const store = storage();
  const raw = JSON.stringify(next);
  if (store && !memoryOnly) {
    try {
      store.setItem(PROGRESS_STORAGE_KEY, raw);
      snapshotRaw = raw;
    } catch {
      memoryOnly = true;
    }
  }
  for (const listener of listeners) listener();
}

export function isLessonComplete(lessonId: string, state: ProgressState = getProgress()): boolean {
  return Object.hasOwn(state.lessons, lessonId);
}

export function setLessonComplete(lessonId: string, complete: boolean): void {
  const lessons = { ...getProgress().lessons };
  if (complete) {
    lessons[lessonId] = { completedAt: new Date().toISOString() };
  } else {
    delete lessons[lessonId];
  }
  commit({ version: 1, lessons });
}

export function resetProgress(): void {
  commit(EMPTY);
}

/** Notifies on changes from this tab and from other tabs (storage event). */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PROGRESS_STORAGE_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}
