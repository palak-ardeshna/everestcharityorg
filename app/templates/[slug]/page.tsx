import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { templates, getTemplate } from '@/lib/templates';
import { getCategory } from '@/lib/categories';
import { getArticle } from '@/lib/articles';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';
import { TemplateCard } from '@/components/Cards';
import { CardImage } from '@/components/CardImage';
import { templateImage } from '@/lib/images';
import { JsonLd } from '@/components/JsonLd';
import { site } from '@/lib/site';

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getTemplate(params.slug);
  if (!t) return {};
  return {
    title: t.title,
    description: t.excerpt,
    alternates: { canonical: `/templates/${t.slug}` },
    openGraph: { title: t.title, description: t.excerpt },
  };
}

export default function TemplateDetail({ params }: { params: { slug: string } }) {
  const t = getTemplate(params.slug);
  if (!t) notFound();
  const cat = getCategory(t.category);
  const related = t.related.map(getTemplate).filter(Boolean) as NonNullable<ReturnType<typeof getTemplate>>[];
  const relatedArticles = t.relatedArticles.map(getArticle).filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: t.title,
    description: t.excerpt,
    url: `${site.url}/templates/${t.slug}`,
    creator: { '@type': 'Organization', name: site.name },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: t.rating,
      ratingCount: t.ratingCount,
      bestRating: 5,
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { label: 'Templates', href: '/templates' },
          { label: cat?.name ?? '', href: `/templates/category/${t.category}` },
          { label: t.title, href: `/templates/${t.slug}` },
        ]}
      />

      <section className="container-tn grid gap-10 py-8 lg:grid-cols-2">
        <CardImage
          src={templateImage[t.slug]}
          emoji={cat?.emoji}
          className="aspect-[4/3] rounded-card border border-line"
          emojiClassName="text-7xl"
        />
        <div>
          <div className="flex items-center gap-2">
            <span className="pill bg-surface text-muted">{cat?.name}</span>
            <span className={`pill ${t.tier === 'Free' ? 'bg-accent-light text-accent-dark' : 'bg-brand-light text-brand-dark'}`}>
              {t.tier}
            </span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl">{t.title}</h1>
          <p className="mt-2 text-amber-500">
            ★ {t.rating.toFixed(1)} <span className="text-muted">({t.ratingCount} ratings)</span>
          </p>
          <p className="mt-4 text-muted">{t.excerpt}</p>
          <p className="mt-4 text-sm text-muted">Available in: {t.formats.join(', ')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="btn-accent">Download {t.tier === 'Free' ? 'Free' : 'with Pro'}</a>
            <a href="#" className="btn-ghost">Preview</a>
          </div>
        </div>
      </section>

      <article className="container-tn grid gap-12 py-8 lg:grid-cols-[1fr_300px]">
        <div className="prose-tn max-w-none">
          <h2>Description</h2>
          {t.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>Benefits</h2>
          <ul>
            {t.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <h2>Use Cases</h2>
          <ul>
            {t.useCases.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>

          <h2>How to Use</h2>
          <ol className="mb-4 list-decimal space-y-1 pl-6">
            {t.howToUse.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <FAQ items={t.faq} />
        </div>

        <aside className="space-y-6">
          {relatedArticles.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-ink">Related Articles</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {relatedArticles.map((a) => (
                  <li key={a!.slug}>
                    <Link href={`/blog/${a!.slug}`} className="text-brand hover:underline">
                      {a!.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink">Get more templates</h3>
            <p className="mt-2 text-sm text-muted">New templates added every week. Browse the full library.</p>
            <Link href="/templates" className="btn-primary mt-3 w-full">Browse Templates</Link>
          </div>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="container-tn py-10">
          <h2 className="mb-6 text-2xl">Related Templates</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <TemplateCard key={r.slug} t={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
