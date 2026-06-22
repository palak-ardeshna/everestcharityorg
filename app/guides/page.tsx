import type { Metadata } from 'next';
import Link from 'next/link';
import { articles } from '@/lib/articles';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Guides — Topical Resource Hubs',
  description:
    'Pillar guides on productivity, study skills, career growth, business systems, and AI productivity, with links to every article in each cluster.',
  alternates: { canonical: '/guides' },
};

const pillars = [
  { key: 'productivity', label: 'Productivity', emoji: '📈', blurb: 'Build routines, plan your time, and get more done.' },
  { key: 'study-skills', label: 'Study Skills', emoji: '📚', blurb: 'Study smarter, take better notes, and ace exams.' },
  { key: 'career-growth', label: 'Career Growth', emoji: '💼', blurb: 'Write standout resumes and grow your career.' },
  { key: 'business-systems', label: 'Business Systems', emoji: '🏢', blurb: 'Run your business with simple, repeatable systems.' },
  { key: 'ai-productivity', label: 'AI Productivity', emoji: '🤖', blurb: 'Use AI to work faster and smarter.' },
] as const;

export default function GuidesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Guides', href: '/guides' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Guides</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Deep-dive resource hubs organized by topic. Each guide links to every article in its cluster.
        </p>

        <div className="mt-10 space-y-10">
          {pillars.map((p) => {
            const items = articles.filter((a) => a.category === p.key);
            return (
              <div key={p.key} className="rounded-card border border-line p-6">
                <h2 className="text-2xl">
                  {p.emoji} {p.label}
                </h2>
                <p className="mt-1 text-muted">{p.blurb}</p>
                {items.length > 0 ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {items.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/blog/${a.slug}`} className="text-brand hover:underline">
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-muted">More articles in this cluster coming soon.</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
