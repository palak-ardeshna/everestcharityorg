import type { Metadata } from 'next';
import { articles } from '@/lib/articles';
import { ArticleCard } from '@/components/Cards';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Newsletter } from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Blog — Productivity, Study, Career & Business Guides',
  description:
    'Actionable guides on productivity, study skills, career growth, business systems, and AI productivity from the TemplateNest team.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const [featured, ...rest] = articles;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">The TemplateNest Blog</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Practical guides to help you get organized, study smarter, and grow your career and business.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[featured, ...rest].map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
