import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms and conditions governing your use of TemplateNest and its templates and tools.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <LegalLayout title="Terms & Conditions" href="/terms" updated="June 22, 2026">
      <p>
        These Terms &amp; Conditions (“Terms”) govern your use of {site.domain} (the “Site”) operated by{' '}
        {site.name}. By accessing or using the Site, you agree to these Terms.
      </p>

      <h2>Use of the Site</h2>
      <p>
        You may use the Site and its templates and tools for lawful personal and commercial purposes. You may not
        misuse the Site, attempt to disrupt it, or use it to distribute unlawful or harmful content.
      </p>

      <h2>Template license</h2>
      <ul>
        <li>Free and premium templates are licensed to you for personal and commercial use.</li>
        <li>You may customize templates for your own projects and clients.</li>
        <li>You may <strong>not</strong> resell, redistribute, or republish our templates as your own products.</li>
      </ul>

      <h2>Accounts and payments</h2>
      <p>
        Paid plans are billed as described on our pricing page. You are responsible for keeping your account
        credentials secure. Refunds are handled per our stated refund policy.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All Site content, branding, and original template designs are the property of {site.name} unless otherwise
        stated, and are protected by applicable laws.
      </p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The Site and its resources are provided “as is” without warranties of any kind. To the maximum extent
        permitted by law, {site.name} is not liable for any damages arising from your use of the Site. See our
        Disclaimer for more.
      </p>

      <h2>Changes to these Terms</h2>
      <p>We may revise these Terms at any time. Continued use of the Site constitutes acceptance of the updated Terms.</p>

      <h2>Contact</h2>
      <p>Questions about these Terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalLayout>
  );
}
