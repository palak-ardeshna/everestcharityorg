export type Category = {
  slug: string;
  name: string;
  emoji: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: 'productivity',
    name: 'Productivity',
    emoji: '📈',
    blurb: 'Planners, habit trackers, and time-blocking systems to get more done.',
  },
  {
    slug: 'study',
    name: 'Study',
    emoji: '📚',
    blurb: 'Exam planners, revision schedules, and study dashboards for students.',
  },
  {
    slug: 'career',
    name: 'Career',
    emoji: '💼',
    blurb: 'Resumes, cover letters, and job trackers to land your next role.',
  },
  {
    slug: 'business',
    name: 'Business',
    emoji: '🏢',
    blurb: 'CRMs, invoices, and project trackers to run your business.',
  },
  {
    slug: 'creators',
    name: 'Creators',
    emoji: '🎬',
    blurb: 'Content calendars and publishing planners for creators.',
  },
  {
    slug: 'finance',
    name: 'Personal Finance',
    emoji: '💰',
    blurb: 'Budget trackers and money planners to take control of your finances.',
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
