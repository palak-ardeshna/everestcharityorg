import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { templates } from '@/lib/templates';
import { tools } from '@/lib/tools';
import { articles } from '@/lib/articles';
import { categories } from '@/lib/categories';
import { primaryNav, legalNav } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'A human-readable map of every page on TemplateNest.',
  alternates: { canonical: '/sitemap' },
};

function Group({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-lg">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-brand hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SitemapPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Sitemap', href: '/sitemap' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Sitemap</h1>
        <p className="mt-3 text-muted">Every page on TemplateNest, in one place.</p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <Group title="Main" links={primaryNav} />
          <Group title="Categories" links={categories.map((c) => ({ label: c.name, href: `/templates/category/${c.slug}` }))} />
          <Group title="Templates" links={templates.map((t) => ({ label: t.title, href: `/templates/${t.slug}` }))} />
          <Group title="Tools" links={tools.map((t) => ({ label: t.name, href: `/tools/${t.slug}` }))} />
          <Group title="Blog" links={articles.map((a) => ({ label: a.title, href: `/blog/${a.slug}` }))} />
          <Group title="Legal" links={legalNav} />
        </div>
      </section>
    </>
  );
}
