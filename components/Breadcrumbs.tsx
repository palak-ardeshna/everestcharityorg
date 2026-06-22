import Link from 'next/link';
import { site } from '@/lib/site';
import { JsonLd } from './JsonLd';

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: 'Home', href: '/' }, ...items];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href === '/' ? '' : c.href}`,
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="container-tn pt-6 text-sm text-muted">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>›</span>}
            {i === all.length - 1 ? (
              <span className="text-body">{c.label}</span>
            ) : (
              <Link href={c.href} className="hover:text-brand">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
