import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ui } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { useProgress } from '@/lib/progress/react';
import { isLessonComplete, setLessonComplete } from '@/lib/progress/store';
import styles from './progress.module.css';

/** "I finished this lesson" toggle. Saved on this device only (localStorage). */
export default function LessonCompleteToggle({ lessonId }: { lessonId: string }) {
  const progress = useProgress();
  const complete = isLessonComplete(lessonId, progress);
  const ready = useHydrated();
  const [message, setMessage] = useState('');

  function toggle() {
    setLessonComplete(lessonId, !complete);
    setMessage(complete ? ui.lesson.unsaved : ui.lesson.saved);
  }

  return (
    <div className={styles.toggle} data-feature="lesson-complete" data-ready={ready ? 'true' : 'false'}>
      <Button variant={complete ? 'primary' : 'secondary'} aria-pressed={complete} disabled={!ready} onClick={toggle}>
        {complete ? <span aria-hidden="true">✓</span> : null}
        {ui.lesson.markComplete}
      </Button>
      <p className={styles.status} role="status">
        {message}
      </p>
    </div>
  );
}
