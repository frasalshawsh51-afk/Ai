import { useSyncExternalStore } from 'react';
import { getProgress, getServerProgress, subscribe, type ProgressState } from './store';

/**
 * React binding for the progress store.
 * Static HTML renders with empty progress; after hydration the component
 * re-renders with the learner's saved progress (no hydration mismatch).
 */
export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getProgress, getServerProgress);
}
