/**
 * Where the learner stopped inside a lesson (LEARNING_MODEL.md §2 rule 7, §7).
 *
 * Same conventions as the progress store in src/lib/progress/store.ts:
 * one versioned JSON value in localStorage, no account, no server,
 * memory fallback when storage is blocked, corrupted values ignored,
 * other tabs notified through the `storage` event.
 *
 * Why a second key: the existing store keeps only `completedAt` per lesson and
 * rewrites its whole value on every change, so step data written into it would
 * be erased the next time a lesson is marked complete. Folding this into
 * store.ts is a one-file change for the owner of src/lib/progress/.
 */
import { useSyncExternalStore } from 'react';

export const STEP_STORAGE_KEY = 'ai-school.steps.v1';

export interface LessonSteps {
  /** Index (0-based) of the step the learner last looked at. */
  readonly current: number;
  /** Highest index (0-based) the learner has reached. */
  readonly reached: number;
  /** Number of steps in the lesson when it was saved. */
  readonly total: number;
  /** Day of the last change, YYYY-MM-DD (dates are stored as days, LEARNING_MODEL.md §7). */
  readonly updatedOn: string;
}

export interface StepState {
  readonly version: 1;
  readonly lessons: Readonly<Record<string, LessonSteps>>;
}

const EMPTY: StepState = Object.freeze({ version: 1, lessons: Object.freeze({}) });

const listeners = new Set<() => void>();
let snapshot: StepState = EMPTY;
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

function isIndex(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < 50;
}

function parse(raw: string | null): StepState {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (isRecord(value) && value.version === 1 && isRecord(value.lessons)) {
      const lessons: Record<string, LessonSteps> = {};
      for (const [id, entry] of Object.entries(value.lessons)) {
        if (!isRecord(entry)) continue;
        const { current, reached, total, updatedOn } = entry;
        if (isIndex(current) && isIndex(reached) && isIndex(total) && current < total && reached < total) {
          lessons[id] = {
            current,
            reached: Math.max(reached, current),
            total,
            updatedOn: typeof updatedOn === 'string' ? updatedOn : '',
          };
        }
      }
      return { version: 1, lessons };
    }
  } catch {
    // Corrupted value: start again.
  }
  return EMPTY;
}

export function getStepState(): StepState {
  const store = storage();
  if (memoryOnly || !store) return snapshot;
  let raw: string | null;
  try {
    raw = store.getItem(STEP_STORAGE_KEY);
  } catch {
    return snapshot;
  }
  if (raw !== snapshotRaw) {
    snapshotRaw = raw;
    snapshot = parse(raw);
  }
  return snapshot;
}

/** Static rendering knows nothing about the learner. */
export function getServerStepState(): StepState {
  return EMPTY;
}

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function commit(next: StepState): void {
  snapshot = next;
  const store = storage();
  const raw = JSON.stringify(next);
  if (store && !memoryOnly) {
    try {
      store.setItem(STEP_STORAGE_KEY, raw);
      snapshotRaw = raw;
    } catch {
      memoryOnly = true;
    }
  }
  for (const listener of listeners) listener();
}

/** Save the step the learner is looking at; `reached` only grows. */
export function saveStep(lessonId: string, index: number, total: number): void {
  const state = getStepState();
  const previous = state.lessons[lessonId];
  const safeTotal = Math.max(1, Math.trunc(total));
  const current = Math.min(Math.max(0, Math.trunc(index)), safeTotal - 1);
  const earlier = previous && previous.total === safeTotal ? previous.reached : 0;
  const entry: LessonSteps = { current, reached: Math.max(earlier, current), total: safeTotal, updatedOn: today() };
  commit({ version: 1, lessons: { ...state.lessons, [lessonId]: entry } });
}

export function subscribeSteps(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STEP_STORAGE_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

/** Saved steps for one lesson (undefined in static HTML and before the first save). */
export function useLessonSteps(lessonId: string): LessonSteps | undefined {
  const state = useSyncExternalStore(subscribeSteps, getStepState, getServerStepState);
  return state.lessons[lessonId];
}
