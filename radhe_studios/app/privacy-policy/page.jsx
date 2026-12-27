import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/privacy-policy/'

export const metadata = {
  title: 'Privacy Policy — Radhe Studios',
  description:
    'Privacy Policy for Radhe Studios, Jalna: what information we collect through forms, WhatsApp and email, how we use and share it, cookies, and your rights. Contact info@radhestudios.com.',
  alternates: { canonical },
  openGraph: {
    title: 'Privacy Policy — Radhe Studios',
    description: 'How Radhe Studios collects, uses and protects information shared through this website, WhatsApp and email.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy — Radhe Studios',
    description: 'How Radhe Studios handles information shared through forms, WhatsApp and email.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      intro="This Privacy Policy explains what information Radhe Studios collects through this website, WhatsApp, email and phone, how we use it, when we share it, and the choices you have. Radhe Studios is a branding and marketing agency based at Shop No. 1, Shakun Plaza, near Domino\u2019s, Jalna 431203, Maharashtra. For any privacy question, write to info@radhestudios.com or call +91 8010608195."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      sections={[
        {
          heading: 'Information We Collect',
          paragraphs: [
            'We collect information you choose to share with us. When you fill a form on this website, message us on WhatsApp, email us or call us, we may receive your name, phone number, email address, business name, city and the details of your enquiry or project. If you apply as a creator through Radhe Talent, we may also receive your social media profile links, niche and audience details. If you become a client, we collect the business information needed to deliver the agreed services, such as brand assets, account access you grant us, and billing details.',
          ],
          bullets: [
            'Contact details: name, phone, email, business name and city',
            'Enquiry details: services you are interested in and project information',
            'Creator details: profile links, niche and audience information you submit',
            'Client information: brand assets, granted account access and billing details',
            'Basic website usage data through cookies, as described in our Cookie Policy',
          ],
        },
        {
          heading: 'How We Use Your Information',
          paragraphs: [
            'We use your information to respond to enquiries, prepare proposals, deliver agreed services, communicate about ongoing work, send invoices, and improve our website and services. Creator information submitted to Radhe Talent is used to evaluate fit and to contact you about relevant brand collaborations. We may send service-related updates about work you have engaged us for. We do not sell your personal information to third parties.',
          ],
        },
        {
          heading: 'How We Share Information',
          paragraphs: [
            'We share information only where it is needed to run our business and deliver services: with team members and contractors working on your project, with service providers such as hosting, email and analytics tools that process data on our behalf, and with brands or creators where a collaboration you have agreed to requires it — for example, sharing a creator\u2019s public profile with a brand considering a campaign. We may also disclose information if required by law or a lawful request from authorities.',
          ],
        },
        {
          heading: 'Cookies and Website Data',
          paragraphs: [
            'This website may use cookies and similar technologies to keep the site working, understand how pages are used and measure marketing performance. Details of cookie types and how to control them are in our Cookie Policy. You can block or delete cookies in your browser settings; some site features may then work differently.',
          ],
        },
        {
          heading: 'Data Retention and Security',
          paragraphs: [
            'We keep enquiry and client information for as long as needed to respond, deliver services, meet accounting and legal obligations, and maintain business records. We use reasonable administrative and technical measures to protect information, including limiting access to people who need it for their work. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.',
          ],
        },
        {
          heading: 'Your Rights and Choices',
          paragraphs: [
            'You may ask us to access, correct or delete personal information we hold about you, or to stop using it for marketing communication, by writing to info@radhestudios.com. We will respond within a reasonable time. If you have engaged us for services, some records may need to be retained for legal, tax or contractual reasons even after a deletion request.',
          ],
          bullets: [
            'Ask what personal information we hold about you',
            'Ask us to correct inaccurate information',
            'Ask us to delete your information, subject to legal retention needs',
            'Opt out of marketing communication at any time',
          ],
        },
        {
          heading: 'Third-Party Links and Platforms',
          paragraphs: [
            'Our website and profiles link to third-party platforms such as Instagram, WhatsApp, Google and client websites. Those platforms have their own privacy policies, which govern information you share there. We are not responsible for the privacy practices of third-party sites.',
          ],
        },
        {
          heading: 'Updates to This Policy',
          paragraphs: [
            'We may update this Privacy Policy as our services, tools or legal obligations change. The latest version will always be available on this page. Continued use of our website or services after an update means you accept the updated policy.',
          ],
        },
        {
          heading: 'Contact Us',
          paragraphs: [
            'Radhe Studios, Shop No. 1, Shakun Plaza, near Domino\u2019s, Jalna 431203, Maharashtra, India. Email: info@radhestudios.com. Phone / WhatsApp: +91 8010608195.',
          ],
        },
      ]}
      links={[
        { label: 'Terms of Service', href: '/terms/' },
        { label: 'Cookie Policy', href: '/cookie-policy/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy — Radhe Studios',
        url: canonical,
      }}
      canonical={canonical}
    />
  )
}
