/**
 * The seven destinations of the homepage (learning/HOMEPAGE_IA.md §3, directive §7).
 * Titles and promises are the IA's copy; the order is the directive's. Each destination leads into its
 * path page (/paths/<slug>/). Minutes are the learning design's estimates, shown as estimates.
 */
import type { IconName } from './icons';

export type DestinationId = 'images' | 'websites' | 'video' | 'content' | 'agents' | 'project';

export interface Destination {
  id: DestinationId;
  /** Path page slug (src/content/paths/<slug>.json). */
  slug: string;
  title: string;
  promise: string;
  /** One meta line (HOMEPAGE_IA §3), an estimate. */
  meta: string;
  /** Start button: a verb, at most three words. */
  cta: string;
  thumb?: string;
  icon: IconName;
}

export const destinations: readonly Destination[] = [
  {
    id: 'images',
    slug: 'images-visual-identity',
    title: 'تصميم الصور والهوية',
    promise: 'حوّل فكرتك إلى تصميم',
    meta: 'أول نتيجة: نحو 5 دقائق',
    cta: 'ابدأ بالصور',
    thumb: '/media/home/thumb-images.webp',
    icon: 'images',
  },
  {
    id: 'websites',
    slug: 'websites',
    title: 'بناء المواقع',
    promise: 'ابنِ موقعك بلغتك',
    meta: 'أول صفحة: نحو 5 دقائق',
    cta: 'ابدأ بالمواقع',
    thumb: '/media/home/thumb-websites.webp',
    icon: 'website',
  },
  {
    id: 'video',
    slug: 'video',
    title: 'صناعة الفيديو',
    promise: 'من الفكرة إلى المشهد',
    meta: 'ابدأ بمشهد واحد',
    cta: 'ابدأ بالفيديو',
    thumb: '/media/home/thumb-video.webp',
    icon: 'video',
  },
  {
    id: 'content',
    slug: 'content-writing',
    title: 'كتابة المحتوى',
    promise: 'اكتب نصًا يفهمه جمهورك من أول سطر',
    meta: 'ابدأ بطلب واضح',
    cta: 'ابدأ بالمحتوى',
    icon: 'content',
  },
  {
    id: 'agents',
    slug: 'agents-openclaw',
    title: 'الوكلاء الأذكياء',
    promise: 'ابنِ فريق عملك الذكي',
    meta: 'ابدأ بملف القواعد',
    cta: 'ابدأ بالوكلاء',
    icon: 'agents',
  },
  {
    id: 'project',
    slug: 'complete-project',
    title: 'مشروع متكامل',
    promise: 'اجمع الهوية والموقع والصور في مشروع واحد',
    meta: 'خطة من ثلاث محطات',
    cta: 'ابدأ مشروعك',
    thumb: '/media/home/thumb-project.webp',
    icon: 'project',
  },
];

export const DEFAULT_DESTINATION: DestinationId = 'websites';

/** The seventh destination: the chooser. */
export const notSure = {
  slug: 'ai-foundations',
  title: 'ما أعرف من وين أبدأ',
  promise: 'ثلاثة أسئلة، ونقترح لك أول خطوة',
} as const;
