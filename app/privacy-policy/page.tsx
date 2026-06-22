import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How TemplateNest collects, uses, and protects your information, including cookies and Google AdSense.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" href="/privacy-policy" updated="June 22, 2026">
      <p>
        This Privacy Policy explains how {site.name} (“we”, “us”, “our”) collects, uses, and protects your
        information when you visit {site.domain} (the “Site”). By using the Site, you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you provide:</strong> your name and email when you contact us or subscribe to our newsletter.</li>
        <li><strong>Usage data:</strong> pages visited, device and browser type, and referring URLs, collected via analytics.</li>
        <li><strong>Cookies:</strong> small files stored on your device to enable features and measure performance. See our Cookie Policy.</li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To operate, maintain, and improve the Site.</li>
        <li>To respond to your messages and provide support.</li>
        <li>To send our newsletter (only if you subscribe — you can unsubscribe anytime).</li>
        <li>To analyze traffic and improve our content and tools.</li>
      </ul>

      <h2>Advertising and Google AdSense</h2>
      <p>
        We may use third-party advertising, including <strong>Google AdSense</strong>, to serve ads when you
        visit the Site.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and
          other websites.
        </li>
        <li>
          Google’s use of advertising cookies (including the <strong>DART cookie</strong>) enables it and its
          partners to serve ads based on your visit to our Site and/or other sites on the Internet.
        </li>
        <li>
          You may opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads">Google Ads Settings</a>, or opt out of third-party vendor
          cookies at <a href="https://www.aboutads.info">aboutads.info</a>.
        </li>
      </ul>

      <h2>Analytics</h2>
      <p>
        We use privacy-respecting analytics to understand how visitors use the Site. This data is aggregated and
        does not identify you personally.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your location, you may have rights under the GDPR (EU/UK) or CCPA (California), including the
        right to access, correct, or delete your personal data. To exercise these rights, contact us at{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Children’s privacy</h2>
      <p>The Site is not directed to children under 13, and we do not knowingly collect their personal data.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The “Last updated” date reflects the latest revision.</p>

      <h2>Contact</h2>
      <p>Questions about this policy? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalLayout>
  );
}
