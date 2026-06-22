import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategory } from '@/lib/categories';
import { templatesByCategory } from '@/lib/templates';
import { TemplateCard } from '@/components/Cards';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Newsletter } from '@/components/Newsletter';

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = getCategory(params.category);
  if (!c) return {};
  return {
    title: `${c.name} Templates`,
    description: `${c.blurb} Browse free ${c.name.toLowerCase()} templates for Notion, PDF, and more.`,
    alternates: { canonical: `/templates/category/${c.slug}` },
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const c = getCategory(params.category);
  if (!c) notFound();
  const items = templatesByCategory(c.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Templates', href: '/templates' },
          { label: c.name, href: `/templates/category/${c.slug}` },
        ]}
      />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">
          {c.emoji} {c.name} Templates
        </h1>
        <p className="mt-3 max-w-2xl text-muted">{c.blurb}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <TemplateCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
