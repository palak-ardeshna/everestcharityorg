import Link from 'next/link';
import { site, legalNav } from '@/lib/site';
import { categories } from '@/lib/categories';

const cols = [
  {
    title: 'Templates',
    links: [
      { label: 'Daily Planner', href: '/templates/daily-planner-template' },
      { label: 'Resume Template', href: '/templates/resume-template' },
      { label: 'Budget Planner', href: '/templates/budget-planner-template' },
      { label: 'Content Calendar', href: '/templates/content-calendar-template' },
      { label: 'Browse all →', href: '/templates' },
    ],
  },
  {
    title: 'Tools',
    links: [
      { label: 'Word Counter', href: '/tools/word-counter' },
      { label: 'Character Counter', href: '/tools/character-counter' },
      { label: 'Case Converter', href: '/tools/case-converter' },
      { label: 'JSON Formatter', href: '/tools/json-formatter' },
      { label: 'All tools →', href: '/tools' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: '/blog' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Guides', href: '/guides' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-surface">
      <div className="container-tn grid grid-cols-2 gap-8 py-14 md:grid-cols-5">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-semibold text-ink">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white">◆</span>
            TemplateNest
          </Link>
          <p className="mt-3 text-sm text-muted">
            The Productivity Resource Library. Free templates and tools that save you hours every week.
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-semibold text-ink">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {categories.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={`/templates/category/${c.slug}`} className="hover:text-brand">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-tn flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legalNav.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-brand">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={site.social.twitter} className="hover:text-brand">Twitter</a>
            <a href={site.social.instagram} className="hover:text-brand">Instagram</a>
            <a href={site.social.linkedin} className="hover:text-brand">LinkedIn</a>
            <a href={site.social.pinterest} className="hover:text-brand">Pinterest</a>
            <a href={site.social.youtube} className="hover:text-brand">YouTube</a>
          </div>
        </div>
        <div className="container-tn pb-8 text-xs text-muted">
          © {new Date().getFullYear()} TemplateNest.io · Made for people who love getting organized.
        </div>
      </div>
    </footer>
  );
}
