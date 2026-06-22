import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'About TemplateNest',
  description: 'The story behind TemplateNest — why we built the Productivity Resource Library and what we believe about getting organized.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About', href: '/about' }]} />
      <article className="container-tn max-w-prose py-8">
        <h1 className="text-3xl sm:text-4xl">About TemplateNest</h1>
        <div className="prose-tn mt-6">
          <p>
            TemplateNest started with a simple frustration: every time we wanted to get organized — plan a
            week, prep for an exam, write a resume, invoice a client — we spent more time building the
            system than doing the work. So we started collecting and refining the templates we actually used.
          </p>
          <p>
            That collection became TemplateNest: <strong>The Productivity Resource Library</strong>. Our goal is
            to give you ready-to-use templates and free tools so you can skip the setup and get straight to
            getting things done.
          </p>

          <h2>What we believe</h2>
          <ul>
            <li><strong>Tools should be free and instant.</strong> No signup walls between you and a word counter.</li>
            <li><strong>Templates should be genuinely useful.</strong> Every template is something we’d use ourselves.</li>
            <li><strong>Simple beats complicated.</strong> The best system is the one you’ll actually keep using.</li>
          </ul>

          <h2>What you’ll find here</h2>
          <p>
            A growing library of <Link href="/templates">templates</Link> across productivity, study, career,
            business, and creator workflows; a set of free <Link href="/tools">online tools</Link>; and
            practical <Link href="/guides">guides</Link> that show you how to put them to work.
          </p>

          <h2>Say hello</h2>
          <p>
            We’d love to hear what you’re building and what templates you wish existed. Reach out any time
            via our <Link href="/contact">contact page</Link> — every message reaches a real person.
          </p>
        </div>
      </article>
    </>
  );
}
