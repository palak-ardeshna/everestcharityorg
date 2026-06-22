import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles, getArticle } from '@/lib/articles';
import { getTemplate } from '@/lib/templates';
import { getTool } from '@/lib/tools';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';
import { ArticleCard } from '@/components/Cards';
import { JsonLd } from '@/components/JsonLd';
import { site } from '@/lib/site';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { type: 'article', title: a.title, description: a.excerpt, publishedTime: a.date },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const relTemplates = a.relatedTemplates.map(getTemplate).filter(Boolean);
  const relTools = a.relatedTools.map(getTool).filter(Boolean);
  const relArticles = a.relatedArticles.map(getArticle).filter(Boolean) as NonNullable<ReturnType<typeof getArticle>>[];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    dateModified: a.date,
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/logo.png` } },
    mainEntityOfPage: `${site.url}/blog/${a.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { label: 'Blog', href: '/blog' },
          { label: a.title, href: `/blog/${a.slug}` },
        ]}
      />
      <article className="container-tn py-8">
        <span className="pill bg-surface text-muted">{a.categoryLabel}</span>
        <h1 className="mt-4 max-w-prose text-3xl sm:text-4xl">{a.title}</h1>
        <p className="mt-3 text-sm text-muted">
          By {a.author} · {new Date(a.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} · {a.readingMinutes} min read
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_280px]">
          <div className="prose-tn">
            {a.intro.map((p, i) => (
              <p key={i} className="text-lg">{p}</p>
            ))}

            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2 id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}

            <div className="mt-8 rounded-card border border-line bg-surface p-5">
              <h3 className="text-lg">Key takeaways</h3>
              <ul className="mt-2">
                {a.keyTakeaways.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>

            <FAQ items={a.faq} />

            <div className="mt-10 rounded-card border border-line p-5">
              <p className="text-sm font-semibold text-ink">{a.author}</p>
              <p className="mt-1 text-sm text-muted">
                We build and curate productivity templates and tools at TemplateNest, and write
                practical guides to help you put them to work.
              </p>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-ink">On this page</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {a.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="text-brand hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {relTemplates.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-ink">Templates in this guide</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {relTemplates.map((t) => (
                    <li key={t!.slug}>
                      <Link href={`/templates/${t!.slug}`} className="text-brand hover:underline">{t!.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relTools.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-ink">Free tools</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {relTools.map((t) => (
                    <li key={t!.slug}>
                      <Link href={`/tools/${t!.slug}`} className="text-brand hover:underline">{t!.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>

      {relArticles.length > 0 && (
        <section className="container-tn py-10">
          <h2 className="mb-6 text-2xl">Related Articles</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relArticles.map((r) => (
              <ArticleCard key={r.slug} a={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
