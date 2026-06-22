import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tools, getTool } from '@/lib/tools';
import { getArticle } from '@/lib/articles';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';
import { ToolRunner } from '@/components/tools/ToolRunner';
import { JsonLd } from '@/components/JsonLd';
import { site } from '@/lib/site';

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getTool(params.slug);
  if (!t) return {};
  return {
    title: `${t.name} — Free Online Tool`,
    description: t.excerpt,
    alternates: { canonical: `/tools/${t.slug}` },
  };
}

export default function ToolDetail({ params }: { params: { slug: string } }) {
  const t = getTool(params.slug);
  if (!t) notFound();
  const related = t.related.map(getTool).filter(Boolean);
  const relatedArticles = t.relatedArticles.map(getArticle).filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t.name,
    description: t.excerpt,
    url: `${site.url}/tools/${t.slug}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { label: 'Tools', href: '/tools' },
          { label: t.name, href: `/tools/${t.slug}` },
        ]}
      />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">{t.name}</h1>
        <p className="mt-3 max-w-2xl text-muted">{t.tagline}</p>

        <div className="mt-8 max-w-3xl">
          <ToolRunner slug={t.slug} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="prose-tn max-w-none">
            <h2>How to use {t.name}</h2>
            {t.guide.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <h2>Features</h2>
            <ul>
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <FAQ items={t.faq} />
          </div>

          <aside className="space-y-6">
            {related.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-ink">Related Tools</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {related.map((r) => (
                    <li key={r!.slug}>
                      <Link href={`/tools/${r!.slug}`} className="text-brand hover:underline">{r!.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {relatedArticles.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-ink">Related Articles</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedArticles.map((a) => (
                    <li key={a!.slug}>
                      <Link href={`/blog/${a!.slug}`} className="text-brand hover:underline">{a!.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
