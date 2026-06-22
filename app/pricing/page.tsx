import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Pricing — Free, Pro & Lifetime',
  description: 'Simple pricing for TemplateNest. Start free, upgrade to Pro for all premium templates, or buy a Lifetime license once.',
  alternates: { canonical: '/pricing' },
};

const plans = [
  { name: 'Free', price: '$0', period: 'forever', cta: 'Start Free', href: '/templates', featured: false, features: ['100+ free templates', 'All free tools', 'New templates weekly', 'No credit card'] },
  { name: 'Pro', price: '$7', period: '/month', cta: 'Go Pro', href: '/contact', featured: true, features: ['Everything in Free', 'All premium templates', 'Early access to new drops', 'Priority support'] },
  { name: 'Lifetime', price: '$99', period: 'once', cta: 'Buy Lifetime', href: '/contact', featured: false, features: ['Everything in Pro', 'One payment, forever', 'All future templates', 'Founder badge'] },
];

const faq = [
  { q: 'Is there really a free plan?', a: 'Yes. Over 100 templates and all of our tools are free forever, with no credit card required.' },
  { q: 'Can I cancel Pro anytime?', a: 'Yes, Pro is month-to-month and you can cancel anytime from your account.' },
  { q: 'What does the Lifetime plan include?', a: 'A one-time payment gives you permanent access to all premium templates, including future releases.' },
  { q: 'Do you offer refunds?', a: 'Yes, we offer a 14-day money-back guarantee on all paid plans.' },
];

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Pricing', href: '/pricing' }]} />
      <section className="container-tn py-8">
        <h1 className="text-3xl sm:text-4xl">Simple pricing for power users</h1>
        <p className="mt-3 max-w-2xl text-muted">Start free. Upgrade only when you need premium templates.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`rounded-card border p-6 ${p.featured ? 'border-brand shadow-card' : 'border-line'}`}>
              {p.featured && <span className="pill bg-brand text-white">Most popular</span>}
              <h2 className="mt-3 text-xl">{p.name}</h2>
              <p className="mt-2">
                <span className="text-4xl font-semibold text-ink">{p.price}</span>{' '}
                <span className="text-muted">{p.period}</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-body">
                {p.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <Link href={p.href} className={`mt-6 w-full ${p.featured ? 'btn-primary' : 'btn-ghost'}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-prose">
          <FAQ items={faq} />
        </div>
      </section>
    </>
  );
}
