import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'DMCA Policy',
  description: 'TemplateNest respects intellectual property rights. Learn how to file a DMCA takedown notice or counter-notice.',
  alternates: { canonical: '/dmca' },
};

export default function Dmca() {
  return (
    <LegalLayout title="DMCA Policy" href="/dmca" updated="June 22, 2026">
      <p>
        {site.name} respects the intellectual property rights of others and expects users to do the same. We
        respond to notices of alleged copyright infringement that comply with the Digital Millennium Copyright Act
        (DMCA).
      </p>

      <h2>Filing a takedown notice</h2>
      <p>If you believe content on {site.domain} infringes your copyright, send a written notice including:</p>
      <ul>
        <li>Your physical or electronic signature.</li>
        <li>Identification of the copyrighted work claimed to be infringed.</li>
        <li>The URL or location of the allegedly infringing material.</li>
        <li>Your contact information (name, address, email).</li>
        <li>A statement that you have a good-faith belief the use is not authorized.</li>
        <li>A statement, under penalty of perjury, that the information is accurate and you are authorized to act.</li>
      </ul>

      <h2>Counter-notice</h2>
      <p>
        If you believe your content was removed in error, you may submit a counter-notice with equivalent
        information and a statement consenting to jurisdiction.
      </p>

      <h2>Where to send notices</h2>
      <p>
        Send all DMCA notices to our designated agent at <a href={`mailto:${site.email}`}>{site.email}</a> with the
        subject line “DMCA Notice.” We will respond promptly and may remove infringing content.
      </p>
    </LegalLayout>
  );
}
