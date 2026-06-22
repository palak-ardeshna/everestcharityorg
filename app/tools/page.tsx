import type { Metadata } from 'next';
import { tools } from '@/lib/tools';
import { ToolCard } from '@/components/Cards';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Newsletter } from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Free Online Tools',
  description:
    'Free, no-signup online tools: word counter, character counter, case converter, JSON formatter, password generator, QR code generator, and more.',
  alternates: { canonical: '/tools' },
};

const groups = ['Writing', 'Developer', 'Generators', 'Productivity'] as const;

export default function ToolsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Free Online Tools</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Handy utilities that run right in your browser. No signup, no uploads — instant and private.
        </p>

        {groups.map((g) => {
          const items = tools.filter((t) => t.group === g);
          if (!items.length) return null;
          return (
            <div key={g} className="mt-10">
              <h2 className="mb-4 text-xl">{g}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((t) => (
                  <ToolCard key={t.slug} t={t} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
      <Newsletter />
    </>
  );
}
