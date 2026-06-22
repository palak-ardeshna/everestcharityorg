import Link from 'next/link';
import { templates, templatesByCategory } from '@/lib/templates';
import { tools } from '@/lib/tools';
import { articles } from '@/lib/articles';
import { categories } from '@/lib/categories';
import { TemplateCard, ToolCard, ArticleCard, CategoryCard } from '@/components/Cards';
import { CardImage } from '@/components/CardImage';
import { templateImage } from '@/lib/images';
import { SectionHeader } from '@/components/Section';
import { Newsletter } from '@/components/Newsletter';

const featuredSlugs = [
  'daily-planner-template',
  'study-planner-template',
  'budget-planner-template',
  'resume-template',
  'project-tracker-template',
  'content-calendar-template',
];

export default function Home() {
  const featured = featuredSlugs.map((s) => templates.find((t) => t.slug === s)!).filter(Boolean);
  const latest = articles.slice(0, 3);
  const topTools = tools.slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="container-tn grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="pill bg-brand-light text-brand-dark">✦ 100+ free resources</span>
          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
            Ready-to-Use Templates That Save Hours Every Week
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Discover productivity, study, career, business, and creator templates designed to help
            you get organized and work smarter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/templates" className="btn-primary">Browse Templates</Link>
            <Link href="/tools" className="btn-ghost">Explore Free Tools</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li>✓ 100+ Free Resources</li>
            <li>✓ Productivity Focused</li>
            <li>✓ New Templates Every Week</li>
          </ul>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {featured.slice(0, 4).map((t, i) => (
              <CardImage
                key={t.slug}
                src={templateImage[t.slug]}
                emoji={categories.find((c) => c.slug === t.category)?.emoji}
                className={`card aspect-[4/3] ${i % 2 ? 'translate-y-4' : ''}`}
                emojiClassName="text-4xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured templates */}
      <section className="container-tn py-14">
        <SectionHeader
          title="Featured Templates"
          subtitle="Hand-picked, ready to download."
          link={{ label: 'View all', href: '/templates' }}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TemplateCard key={t.slug} t={t} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-surface py-14">
        <div className="container-tn">
          <SectionHeader title="Popular Categories" subtitle="Browse templates by what you need." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.slug} c={c} count={templatesByCategory(c.slug).length} />
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="container-tn py-14">
        <SectionHeader
          title="Free Tools — no signup, instant"
          subtitle="Handy utilities that run right in your browser."
          link={{ label: 'All tools', href: '/tools' }}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topTools.map((t) => (
            <ToolCard key={t.slug} t={t} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-surface py-14">
        <div className="container-tn">
          <SectionHeader title="How it works" />
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { n: '1', t: 'Browse the library', d: 'Explore 100+ templates and free tools by category.' },
              { n: '2', t: 'Download or use online', d: 'Grab a template or use a tool instantly — no signup.' },
              { n: '3', t: 'Get more done', d: 'Stay organized and save hours every single week.' },
            ].map((s) => (
              <div key={s.n} className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white">{s.n}</span>
                <h3 className="mt-4 text-lg">{s.t}</h3>
                <p className="mt-1 text-sm text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="container-tn py-14">
        <SectionHeader
          title="Latest from the blog"
          subtitle="Guides to help you work smarter."
          link={{ label: 'Visit blog', href: '/blog' }}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
