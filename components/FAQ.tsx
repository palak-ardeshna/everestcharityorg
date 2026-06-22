import { JsonLd } from './JsonLd';

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  if (!items?.length) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section className="mt-12">
      <JsonLd data={schema} />
      <h2 className="mb-4 text-2xl">Frequently Asked Questions</h2>
      <div className="divide-y divide-line rounded-card border border-line">
        {items.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="cursor-pointer list-none font-medium text-ink marker:hidden">
              <span className="flex items-center justify-between">
                {f.q}
                <span className="ml-4 text-muted transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
