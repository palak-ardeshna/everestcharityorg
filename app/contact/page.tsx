import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/lib/site';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the TemplateNest team. Questions, feedback, template requests — we read every message.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact TemplateNest', url: `${site.url}/contact` }} />
      <Breadcrumbs items={[{ label: 'Contact', href: '/contact' }]} />
      <section className="container-tn grid gap-12 py-8 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl sm:text-4xl">Get in touch</h1>
          <p className="mt-3 text-muted">
            Have a question, a template request, or feedback? Fill out the form and we’ll get back to you,
            usually within 1–2 business days.
          </p>
          <div className="mt-6 space-y-2 text-sm text-body">
            <p>📧 Email: <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>🐦 Twitter: <a className="text-brand" href={site.social.twitter}>@templatenest</a></p>
            <p>⏱ Response time: 1–2 business days</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
