import type { Metadata } from 'next';
import Link from 'next/link';
import { templates } from '@/lib/templates';
import { TemplateCard } from '@/components/Cards';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Newsletter } from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Free Resource Library',
  description:
    'Download free resource bundles and packs — student kits, freelancer starter packs, and productivity bundles in Notion, PDF, and Sheets.',
  alternates: { canonical: '/resources' },
};

const bundles = [
  { name: 'Student Productivity Pack', desc: 'Study planner, exam planner, and assignment tracker in one bundle.', items: ['study-planner-template', 'exam-planner-template', 'assignment-tracker-template'] },
  { name: 'Freelancer Starter Kit', desc: 'Everything to run a freelance business: invoice, budget, and project tracker.', items: ['invoice-template', 'budget-planner-template', 'project-tracker-template'] },
  { name: 'Job Seeker Bundle', desc: 'Resume, cover letter, and job application tracker to land your next role.', items: ['resume-template', 'cover-letter-template', 'job-tracker-template'] },
];

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Resources', href: '/resources' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Free Resource Library</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Curated bundles that group related templates so you can get set up in minutes.
        </p>

        <div className="mt-10 space-y-10">
          {bundles.map((b) => {
            const items = b.items.map((s) => templates.find((t) => t.slug === s)!).filter(Boolean);
            return (
              <div key={b.name}>
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-2xl">{b.name}</h2>
                    <p className="mt-1 text-muted">{b.desc}</p>
                  </div>
                  <Link href="/templates" className="text-sm font-semibold text-brand">All templates →</Link>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((t) => (
                    <TemplateCard key={t.slug} t={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
