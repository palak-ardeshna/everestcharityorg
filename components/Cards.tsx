import Link from 'next/link';
import type { Template } from '@/lib/templates';
import type { Tool } from '@/lib/tools';
import type { Article } from '@/lib/articles';
import type { Category } from '@/lib/categories';
import { getCategory } from '@/lib/categories';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-sm text-amber-500" aria-label={`Rated ${rating} out of 5`}>
      ★ <span className="text-muted">{rating.toFixed(1)}</span>
    </span>
  );
}

export function TemplateCard({ t }: { t: Template }) {
  const cat = getCategory(t.category);
  return (
    <Link href={`/templates/${t.slug}`} className="card flex flex-col p-5">
      <div className="mb-4 grid aspect-[16/10] place-items-center rounded-lg bg-gradient-to-br from-brand-light to-surface text-4xl">
        {cat?.emoji ?? '📄'}
      </div>
      <div className="flex items-center justify-between">
        <span className="pill bg-surface text-muted">{cat?.name}</span>
        <span className={`pill ${t.tier === 'Free' ? 'bg-accent-light text-accent-dark' : 'bg-brand-light text-brand-dark'}`}>
          {t.tier}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-ink">{t.title}</h3>
      <p className="mt-1 flex-1 text-sm text-muted">{t.excerpt}</p>
      <div className="mt-3">
        <Stars rating={t.rating} />
      </div>
    </Link>
  );
}

export function ToolCard({ t }: { t: Tool }) {
  return (
    <Link href={`/tools/${t.slug}`} className="card flex flex-col p-5">
      <span className="pill w-fit bg-accent-light text-accent-dark">No signup</span>
      <h3 className="mt-3 text-base font-semibold text-ink">{t.name}</h3>
      <p className="mt-1 text-sm text-muted">{t.tagline}</p>
    </Link>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/blog/${a.slug}`} className="card flex flex-col overflow-hidden">
      <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-brand-light to-surface text-3xl">
        ✍️
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="pill w-fit bg-surface text-muted">{a.categoryLabel}</span>
        <h3 className="mt-3 text-base font-semibold text-ink">{a.title}</h3>
        <p className="mt-1 flex-1 text-sm text-muted">{a.excerpt}</p>
        <span className="mt-3 text-xs text-muted">{a.readingMinutes} min read</span>
      </div>
    </Link>
  );
}

export function CategoryCard({ c, count }: { c: Category; count: number }) {
  return (
    <Link href={`/templates/category/${c.slug}`} className="card flex flex-col p-5">
      <span className="text-3xl">{c.emoji}</span>
      <h3 className="mt-3 text-base font-semibold text-ink">{c.name}</h3>
      <p className="mt-1 text-sm text-muted">{c.blurb}</p>
      <span className="mt-3 text-xs text-muted">{count} templates</span>
    </Link>
  );
}
