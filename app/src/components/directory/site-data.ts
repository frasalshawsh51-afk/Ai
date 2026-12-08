/**
 * Build-time data for the platform pages (Astro only: uses astro:content).
 * Lessons and paths come from the content collections, so new lessons appear
 * in the directory, the tool pages and «تقدّمي» without code changes.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from '@/lib/urls';
import { lessonUsesTool, toToolView, type ToolView } from './tool-model';

export interface LessonInfo {
  id: string;
  title: string;
  summary: string | null;
  level: 1 | 2 | 3;
  minutes: number | null;
  href: string;
}

export interface PathInfo {
  id: string;
  title: string;
  href: string;
  lessons: LessonInfo[];
}

/** Lab pages (`lab-*`) are component test benches, not lessons for learners. */
export function isLearnerLesson(entry: CollectionEntry<'lessons'>): boolean {
  return !entry.id.startsWith('lab-') && !entry.data.draft;
}

function toLesson(entry: CollectionEntry<'lessons'>): LessonInfo {
  return {
    id: entry.id,
    title: entry.data.title,
    summary: entry.data.summary ?? null,
    level: entry.data.level,
    minutes: entry.data.minutes ?? null,
    href: url(`/learn/${entry.id}/`),
  };
}

export async function learnerLessons(): Promise<Array<{ entry: CollectionEntry<'lessons'>; info: LessonInfo }>> {
  const lessons = await getCollection('lessons', isLearnerLesson);
  return lessons.map((entry) => ({ entry, info: toLesson(entry) }));
}

/** Paths in homepage order, each with its learner lessons in path order. */
export async function pathsWithLessons(): Promise<PathInfo[]> {
  const lessons = new Map((await learnerLessons()).map(({ info }) => [info.id, info]));
  const paths = (await getCollection('paths')).sort((a, b) => a.data.order - b.data.order);
  return paths.map((path) => ({
    id: path.id,
    title: path.data.title,
    href: url(`/paths/${path.id}/`),
    lessons: path.data.lessons.map((ref) => lessons.get(ref.id)).filter((lesson): lesson is LessonInfo => Boolean(lesson)),
  }));
}

/** Lessons that are in no path (still listed in «تقدّمي» so no progress is hidden). */
export async function lessonsOutsidePaths(): Promise<LessonInfo[]> {
  const inPaths = new Set((await pathsWithLessons()).flatMap((path) => path.lessons.map((lesson) => lesson.id)));
  return (await learnerLessons()).map(({ info }) => info).filter((lesson) => !inPaths.has(lesson.id));
}

/** Every learner lesson by id: title and link (for «ارجع للدرس»). */
export async function lessonLinks(): Promise<Record<string, { title: string; href: string }>> {
  const out: Record<string, { title: string; href: string }> = {};
  for (const { info } of await learnerLessons()) out[info.id] = { title: info.title, href: info.href };
  return out;
}

export async function toolViews(): Promise<{ source: string; tools: ToolView[] }> {
  const entries = await getCollection('tools');
  return {
    source: entries[0]?.data.source ?? 'fixture',
    tools: entries.map((entry) => toToolView(entry.data as Record<string, unknown>)),
  };
}

/**
 * Lessons that use a tool, in path order first (so the first one is where the
 * tool is first practised), then lessons outside paths.
 */
export async function lessonsUsingTool(toolId: string): Promise<LessonInfo[]> {
  const all = await learnerLessons();
  const using = new Set(all.filter(({ entry }) => lessonUsesTool(entry.body ?? '', toolId)).map(({ info }) => info.id));
  const ordered: LessonInfo[] = [];
  for (const path of await pathsWithLessons()) {
    for (const lesson of path.lessons) if (using.has(lesson.id) && !ordered.some((item) => item.id === lesson.id)) ordered.push(lesson);
  }
  for (const { info } of all) if (using.has(info.id) && !ordered.some((item) => item.id === info.id)) ordered.push(info);
  return ordered;
}

export function toolHref(id: string): string {
  return url(`/tools/${id}/`);
}
