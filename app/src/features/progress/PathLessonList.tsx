import { formatProgress, ui } from '@/i18n/ar';
import { useProgress } from '@/lib/progress/react';
import { isLessonComplete } from '@/lib/progress/store';
import styles from './progress.module.css';

export interface PathLessonItem {
  id: string;
  title: string;
  href: string;
}

/** Ordered lesson list of a path, marked with the learner's local progress. */
export default function PathLessonList({ lessons }: { lessons: PathLessonItem[] }) {
  const progress = useProgress();
  const done = lessons.filter((lesson) => isLessonComplete(lesson.id, progress)).length;

  return (
    <div data-feature="path-progress">
      <p className={styles.summary} data-progress-done={done} data-progress-total={lessons.length}>
        {formatProgress(done, lessons.length)}
      </p>
      <ol className={styles.list}>
        {lessons.map((lesson) => {
          const complete = isLessonComplete(lesson.id, progress);
          return (
            <li key={lesson.id} data-lesson-id={lesson.id} data-complete={complete ? 'true' : 'false'}>
              <a href={lesson.href}>{lesson.title}</a>
              {complete ? <span className={styles.badge}>{ui.path.completed}</span> : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
