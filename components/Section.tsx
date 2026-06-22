import Link from 'next/link';

export function SectionHeader({
  title,
  subtitle,
  link,
}: {
  title: string;
  subtitle?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
      </div>
      {link && (
        <Link href={link.href} className="shrink-0 text-sm font-semibold text-brand hover:text-brand-dark">
          {link.label} →
        </Link>
      )}
    </div>
  );
}
