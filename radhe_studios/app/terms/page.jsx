import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/terms/'

export const metadata = {
  title: 'Terms of Service — Radhe Studios',
  description:
    'Terms of Service for Radhe Studios, Jalna: services, proposals, payment terms, intellectual property, liability and governing law (India, Maharashtra). Contact info@radhestudios.com.',
  alternates: { canonical },
  openGraph: {
    title: 'Terms of Service — Radhe Studios',
    description: 'Terms governing Radhe Studios services: proposals, payments, intellectual property, liability and governing law.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service — Radhe Studios',
    description: 'Terms governing services provided by Radhe Studios, Jalna.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Terms of Service"
      title="Terms of Service"
      intro="These Terms of Service govern your use of this website and the services provided by Radhe Studios, a branding and marketing agency based at Shop No. 1, Shakun Plaza, near Domino\u2019s, Jalna 431203, Maharashtra. By using this website or engaging our services, you agree to these terms. For any question, write to info@radhestudios.com or call +91 8010608195."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]}
      sections={[
        {
          heading: 'Our Services',
          paragraphs: [
            'Radhe Studios provides branding, digital marketing, social media management, content creation, political media, website and app development, SEO, advertising management and related services. Radhe Talent, our creator and influencer management division, coordinates collaborations between brands and creators. The exact scope of any engagement is defined in the written proposal, quotation or agreement shared with the client, not by general descriptions on this website.',
          ],
        },
        {
          heading: 'Proposals and Engagement',
          paragraphs: [
            'Work begins after you accept our written proposal or quotation and any agreed advance is received. Proposals describe deliverables, timelines and fees based on the information available at the time. If the scope changes — additional pages, content, revisions beyond the agreed rounds, or new requirements — we will inform you of any change in fees or timelines before proceeding with the additional work.',
          ],
          bullets: [
            'Scope, deliverables and timelines are confirmed in writing',
            'Changes to scope may change fees and timelines, agreed before extra work',
            'Timelines depend on timely inputs, approvals and access from the client',
            'Either party may pause or end an engagement as per the agreed terms',
          ],
        },
        {
          heading: 'Client Responsibilities',
          paragraphs: [
            'You agree to provide accurate information, brand assets, content inputs and account access needed for the work, and to review and approve deliverables within reasonable time. You are responsible for ensuring that materials you provide — logos, photos, text, product information and claims — are accurate and that you have the right to use them. Delays in inputs or approvals may shift delivery timelines.',
          ],
        },
        {
          heading: 'Fees and Payment Terms',
          paragraphs: [
            'Fees are customised to the scope of each engagement and stated in the written proposal or quotation. Unless otherwise agreed in writing, an advance is payable before work begins and the balance is payable as per the milestones or schedule in the proposal. Recurring services such as monthly social media management are billed in advance for each period. Invoices are payable by the due date stated on them; we may pause work on overdue accounts until payment is received. Taxes, as applicable under Indian law, are charged in addition to fees where required. Third-party costs such as advertising spend, hosting, domains, stock assets or creator fees are payable by the client as agreed in the proposal.',
          ],
        },
        {
          heading: 'Intellectual Property',
          paragraphs: [
            'Content, designs and materials we create specifically for you become yours to use for your business once the related fees are paid in full, unless the proposal states otherwise. Our pre-existing tools, templates, processes and know-how remain our property. You grant us permission to use your brand name, logo and the work we create for you in our portfolio and case studies, using public information, unless you ask us in writing not to. Materials you provide remain your property.',
          ],
        },
        {
          heading: 'Results and Third-Party Platforms',
          paragraphs: [
            'Marketing outcomes depend on many factors outside our control, including platform algorithms, market conditions, budgets and audience behaviour. We do not guarantee specific rankings, follower growth, sales or enquiry numbers. Services involving third-party platforms such as Google, Instagram, Facebook, WhatsApp or advertising networks are subject to those platforms\u2019 own terms and policies, and platform changes may affect delivery.',
          ],
        },
        {
          heading: 'Limitation of Liability',
          paragraphs: [
            'To the maximum extent permitted by law, Radhe Studios is not liable for indirect, incidental or consequential losses, including loss of profit, revenue or data, arising from use of this website or our services. Our total liability for any claim relating to an engagement is limited to the fees paid by you for the specific service giving rise to the claim. Nothing in these terms limits liability that cannot be limited under applicable law.',
          ],
        },
        {
          heading: 'Website Use',
          paragraphs: [
            'Content on this website is provided for general information about Radhe Studios and its services. You may not copy, reproduce or misuse website content, attempt to disrupt the website, or use it for unlawful purposes. We may update website content and these terms at any time; the latest version will be available on this page.',
          ],
        },
        {
          heading: 'Governing Law and Jurisdiction',
          paragraphs: [
            'These terms are governed by the laws of India. Any dispute arising from these terms or our services will be subject to the jurisdiction of the courts in Jalna, Maharashtra, India, unless otherwise agreed in writing.',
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
        { label: 'Privacy Policy', href: '/privacy-policy/' },
        { label: 'Cookie Policy', href: '/cookie-policy/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Terms of Service — Radhe Studios',
        url: canonical,
      }}
      canonical={canonical}
    />
  )
}
