import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for TemplateNest. Our templates, tools, and content are provided for general informational purposes only.',
  alternates: { canonical: '/disclaimer' },
};

export default function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer" href="/disclaimer" updated="June 22, 2026">
      <p>
        The information, templates, and tools provided by {site.name} on {site.domain} are for general
        informational purposes only. All content is provided in good faith; however, we make no representation or
        warranty of any kind regarding its accuracy, adequacy, validity, reliability, or completeness.
      </p>

      <h2>Not professional advice</h2>
      <p>
        Our templates and articles do not constitute professional, legal, financial, medical, or career advice.
        Templates such as resumes, invoices, and budgets are starting points and should be adapted to your
        specific situation. Consult a qualified professional before making important decisions.
      </p>

      <h2>“As is” basis</h2>
      <p>
        All templates and tools are provided “as is.” Your use of them is at your own risk. {site.name} is not
        liable for any loss or damage resulting from their use.
      </p>

      <h2>External links</h2>
      <p>
        The Site may contain links to external websites. We are not responsible for the content or practices of
        any third-party sites.
      </p>

      <h2>Contact</h2>
      <p>Questions about this disclaimer? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalLayout>
  );
}
