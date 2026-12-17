// app/privacy/page.tsx
import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/components/legal/LegalLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How RAHAM Group Co. Ltd collects, uses, and protects your personal information.',
};

const LAST_UPDATED = 'January 2025';

const sections: LegalSection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: (
      <>
        <p>
          RAHAM Group Co. Ltd (&quot;RAHAM&quot;, &quot;we&quot;, &quot;our&quot;) respects your
          privacy. This policy explains what information we collect when you
          visit <strong>rahamgroupcoltd.com</strong>, how we use it, and the
          choices you have.
        </p>
        <p>
          By using this website, you agree to the practices described here. If
          you do not agree, please do not use the site.
        </p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    content: (
      <>
        <p>We collect two kinds of information:</p>
        <ul>
          <li>
            <strong>Information you provide directly</strong> — your name, email
            address, phone number, company, and message content when you submit
            a contact form, request a quote, or email us.
          </li>
          <li>
            <strong>Information collected automatically</strong> — IP address,
            browser type, device type, pages viewed, referring URL, and general
            geographic region, collected via cookies and standard server logs.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    title: 'How We Use Your Information',
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Respond to enquiries, quote requests, and partnership proposals</li>
          <li>Deliver and improve our services</li>
          <li>Send updates about projects, tenders, or news you asked for</li>
          <li>Maintain site security and prevent misuse</li>
          <li>Comply with legal and regulatory obligations</li>
        </ul>
        <p>We never sell your personal information to third parties.</p>
      </>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Legal Basis for Processing',
    content: (
      <p>
        Where applicable law (such as the GDPR) requires a legal basis, we rely
        on: your <strong>consent</strong> (for marketing emails), our{' '}
        <strong>legitimate interests</strong> (to operate and secure the site),
        the <strong>performance of a contract</strong> (when we work with you),
        and <strong>legal obligations</strong> (record-keeping, tax, and
        regulatory compliance).
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing Your Information',
    content: (
      <>
        <p>We share personal information only with:</p>
        <ul>
          <li>Service providers that host, secure, or maintain our website</li>
          <li>Professional advisors (legal, accounting) under confidentiality</li>
          <li>
            Government or regulatory authorities when we are legally required to
            disclose
          </li>
          <li>Successor entities in the event of a merger or acquisition</li>
        </ul>
        <p>
          All third-party processors are bound by written agreements to protect
          your data and use it only for the purposes we specify.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data Retention',
    content: (
      <p>
        We keep personal information only as long as necessary for the purpose
        it was collected, or as required by law. Contact form submissions are
        kept for up to <strong>24 months</strong> unless a longer period is
        needed to support an active business relationship or legal obligation.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    content: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Correct inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Object to or restrict certain processing</li>
          <li>Withdraw consent at any time</li>
          <li>Request a portable copy of your data</li>
        </ul>
        <p>
          To exercise any of these rights, email{' '}
          <a href="mailto:info@rahamgroupcoltd.com">
            info@rahamgroupcoltd.com
          </a>
          . We will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    content: (
      <p>
        We use industry-standard measures — TLS encryption, access controls,
        audit logging, and staff training — to protect your data. No system is
        perfectly secure; if we ever detect a breach affecting your personal
        information, we will notify you and any relevant regulator as required
        by law.
      </p>
    ),
  },
  {
    id: 'international-transfers',
    title: 'International Transfers',
    content: (
      <p>
        RAHAM operates across South Sudan and East Africa. Your information may
        be processed in countries other than your own. When we transfer data
        across borders, we use appropriate safeguards such as standard
        contractual clauses to ensure equivalent protection.
      </p>
    ),
  },
  {
    id: 'children',
    title: "Children's Privacy",
    content: (
      <p>
        This website is intended for business and professional audiences. We do
        not knowingly collect personal information from anyone under 16. If you
        believe a child has provided us with data, contact us and we will delete
        it promptly.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    content: (
      <p>
        We may update this policy from time to time. When we do, we will revise
        the &quot;Last updated&quot; date above. Material changes will be
        highlighted on the homepage for at least 14 days. Continued use of the
        site after changes take effect constitutes acceptance.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: (
      <p>
        RAHAM Group Co. Ltd · City Mall, Juba, South Sudan ·{' '}
        <a href="mailto:info@rahamgroupcoltd.com">info@rahamgroupcoltd.com</a>{' '}
        · +211 927 027 056
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="How RAHAM Group Co. Ltd collects, uses, and protects your personal information."
      
      intro={
        <p>
          Your privacy matters to us. This policy is written in plain language
          so you can understand exactly what we do with your data — and what
          you can ask us to do with it.
        </p>
      }
      sections={sections}
    />
  );
}