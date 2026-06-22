import { Breadcrumbs } from '@/components/Breadcrumbs';

export function LegalLayout({
  title,
  href,
  updated,
  children,
}: {
  title: string;
  href: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs items={[{ label: title, href }]} />
      <article className="container-tn max-w-prose py-8">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
        <div className="prose-tn mt-6">{children}</div>
      </article>
    </>
  );
}
