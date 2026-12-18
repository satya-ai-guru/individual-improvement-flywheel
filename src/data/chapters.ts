import { chaptersPart0 } from './chaptersPart0';
import { chaptersPart1 } from './chaptersPart1';
import { chaptersPart2 } from './chaptersPart2';
import { chaptersPart3 } from './chaptersPart3';
import type { ChapterData } from './types';

export const ALL_CHAPTERS: ChapterData[] = [
  ...chaptersPart0,
  ...chaptersPart1,
  ...chaptersPart2,
  ...chaptersPart3,
];

export const CHAPTER_BY_SLUG: Record<string, ChapterData> = Object.fromEntries(
  ALL_CHAPTERS.map((c) => [c.slug, c])
);

export const PARTS = [
  { id: 'preface', label: 'Start Here', title: 'Preface & Reader Charter', slugs: ['preface'] },
  {
    id: 'part-1',
    label: 'Part I',
    title: 'Evolving Yourself',
    description: 'Build the internal engine of feedback, inquiry, durable learning, and reflection.',
    slugs: ['chapter-01', 'chapter-02', 'chapter-03', 'chapter-04'],
  },
  {
    id: 'part-2',
    label: 'Part II',
    title: 'Amplifying Yourself',
    description: 'Turn clarity into outcomes through super agency, personal AI agents, and human leadership.',
    slugs: ['chapter-05', 'chapter-06', 'chapter-07'],
  },
  {
    id: 'part-3',
    label: 'Part III',
    title: 'Creating Value & Personal OS',
    description: 'Validate real human value and assemble a calm 90-day Personal Operating System.',
    slugs: ['chapter-08', 'chapter-09'],
  },
  { id: 'conclusion', label: 'Launchpad', title: 'Conclusion & Commitment', slugs: ['conclusion'] },
] as const;

export const AUTHOR_PROFILE = {
  name: 'Satya Gunampalli',
  role: 'AI Transformation Leader · Founder, G5InfoTech',
  email: 'Satya@G5infoTech.com',
  profileUrl: 'https://satya-ai-guru.github.io/profile/',
  linkedinUrl: 'https://www.linkedin.com/in/satyagunampalli/',
  githubUrl: 'https://github.com/satya-ai-guru',
  g5Url: 'https://www.g5infotech.com',
  sunriseUrl: 'https://sunrise-foundation.org',
  photo: './images/satya-gunampalli.jpg',
  shortBio:
    'AI Transformation Leader, systems architect, and founder of G5InfoTech with 30+ years of Fortune 500 execution experience. Dedicated to human development, lifelong self-improvement, and empowering executives, students, educators, and builders to thrive alongside AI without surrendering judgment or humanity.',
  extendedBio:
    'Satya Gunampalli combines over three decades of enterprise technology and Fortune 500 transformation leadership with a deep commitment to human growth. As founder of G5InfoTech and active contributor to the Sunrise Foundation, he advises C-suite leaders on rewiring organizations responsibly while mentoring students, job seekers, parents, and educators to cultivate curiosity, agency, and enduring human capability. The Individual Improvement Flywheel is Book One of his Self-Improving Systems Series.',
};
