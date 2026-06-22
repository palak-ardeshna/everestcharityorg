import type { Metadata } from 'next';
import { templates } from '@/lib/templates';
import { categories } from '@/lib/categories';
import Link from 'next/link';
import { TemplateCard } from '@/components/Cards';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Newsletter } from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Free & Premium Templates',
  description:
    'Browse 100+ free and premium templates for productivity, study, career, business, and creators. Notion, PDF, Google Docs, and Sheets.',
  alternates: { canonical: '/templates' },
};

export default function TemplatesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Templates', href: '/templates' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Free &amp; Premium Templates</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Ready-to-use templates for every workflow — download in Notion, PDF, Google Docs, or Sheets.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="pill bg-brand text-white">All</span>
          {categories.map((c) => (
            <Link key={c.slug} href={`/templates/category/${c.slug}`} className="pill bg-surface text-body hover:bg-brand-light">
              {c.emoji} {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <TemplateCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
