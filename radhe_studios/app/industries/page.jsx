import SeoPage from '@/app/components/SeoPage'
import { industries } from './data'

const canonical = 'https://www.radhestudios.com/industries/'

export const metadata = {
  title: 'Industries We Serve — Digital Marketing by Industry | Radhe Studios, Jalna',
  description:
    'Industries we serve at Radhe Studios, Jalna: healthcare, coaching, jewellery, fashion, hotels, real estate, political leaders, solar, automobile, retail, manufacturing, finance and more. Industry-wise digital marketing across Jalna, CSN, Marathwada and Maharashtra.',
  alternates: { canonical },
  openGraph: {
    title: 'Industries We Serve — Radhe Studios',
    description:
      'Digital marketing planned by industry: healthcare, education, jewellery, fashion, hospitality, real estate, political media, solar and more, from Jalna to Maharashtra.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Serve — Radhe Studios, Jalna',
    description: 'Industry-wise social media, SEO, ads, websites and content for businesses and leaders across Marathwada and Maharashtra.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Industries We Serve"
      title="Digital Marketing for Every Industry We Serve"
      intro="Radhe Studios plans marketing by industry, not by template. A hospital, a coaching institute, a jewellery showroom and a political leader win customers in completely different ways — different searches, different proof, different seasons. Choose your industry below to see the services, content ideas and local SEO approach we use for businesses like yours in Jalna, Chhatrapati Sambhajinagar, Marathwada and Maharashtra."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Industries We Serve' }]}
      canonical={canonical}
      stats={[
        { value: '18', label: 'Industry pages with services and content planned per sector' },
        { value: 'Jalna + CSN', label: 'Based in Jalna, serving CSN and the Marathwada region' },
        { value: 'Google + Reels', label: 'Local search, Instagram, YouTube and WhatsApp enquiry systems' },
        { value: '24/7', label: 'WhatsApp support for enquiries and campaign updates' },
      ]}
      cardLinksTitle="Choose Your Industry"
      cardLinks={industries.map((i) => ({
        label: i.name,
        href: `/industries/${i.slug}/`,
        description: `Marketing for ${i.audience}.`,
      }))}
      sections={[
        {
          heading: 'Why Industry-Wise Marketing Works',
          paragraphs: [
            'Customers search with industry language: best coaching near me, bridal jewellery Jalna, solar subsidy process, hospital timings, plot near highway. Generic agency pages cannot answer those searches. Industry pages let us match your services to the exact questions, seasons and trust signals of your buyers, and build Google and Instagram content around them.',
            'It also keeps campaigns honest. Healthcare content must educate without cure claims, finance content must avoid return promises, legal content must respect Bar Council rules, and political content must move daily in Marathi. Knowing the rules of your industry is part of the service.',
          ],
        },
        {
          heading: 'What Every Industry Plan Includes',
          bullets: [
            'Google Business Profile setup, photos, services and review replies',
            'Instagram and YouTube content calendar planned around your season',
            'Local SEO for city and service searches in Jalna, CSN and Marathwada',
            'Meta and Google ads with WhatsApp enquiry follow-up',
            'Website, landing page, branding and creative design as needed',
            'Influencer and creator collaborations through Radhe Talent where relevant',
            'Monthly reporting in plain language, without invented results',
          ],
          paragraphs: [
            'Political media, business marketing and influencer marketing run under one roof at Radhe Studios, so content, ads and creators stay coordinated. Pricing is customised to scope and shared in a written proposal after we understand your business.',
          ],
        },
        {
          heading: 'Serving Jalna, CSN, Marathwada and Maharashtra',
          paragraphs: [
            'Our office is in Jalna, and our ranking focus follows the same order: Jalna first, then Chhatrapati Sambhajinagar, then Marathwada, then Maharashtra. Industry pages are written for that journey — strong local visibility first, then regional expansion with city pages, case studies and consistent content.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'My industry is not listed. Can you still help?',
          a: 'Yes. These 18 pages cover our most requested sectors. Share your business type on WhatsApp and we will plan services around your customers and season.',
        },
        {
          q: 'Do you work outside Jalna?',
          a: 'Yes — Chhatrapati Sambhajinagar, Beed, Parbhani, Nanded, Latur, Nashik, Pune, Mumbai and across Maharashtra. Shoots are scheduled as needed; planning and reporting work remotely.',
        },
        {
          q: 'What does industry marketing cost?',
          a: 'It depends on content volume, shoots, ads and website scope. We share a clear written proposal after a short discussion. Call or WhatsApp +91 8010608195.',
        },
        {
          q: 'How do we start?',
          a: 'Send your business name, city and Google or Instagram profile link. We review your presence and competitors, then propose a practical monthly plan for your industry.',
        },
      ]}
      links={[
        { label: 'Business Marketing', href: '/services/business-marketing/' },
        { label: 'Political Marketing', href: '/services/political-marketing/' },
        { label: 'Influencer Marketing', href: '/services/influencer-marketing/' },
        { label: 'SEO Services', href: '/services/seo/' },
        { label: 'Digital Marketing Agency in Jalna', href: '/digital-marketing-agency-jalna/' },
        { label: 'Our Work & Case Studies', href: '/work/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Industries We Serve — Radhe Studios',
        url: canonical,
        hasPart: industries.map((i) => ({
          '@type': 'WebPage',
          name: `Digital Marketing for ${i.name}`,
          url: `https://www.radhestudios.com/industries/${i.slug}/`,
        })),
      }}
      ctaTitle="Tell us your industry. We will plan the marketing."
    />
  )
}
