import { notFound } from 'next/navigation'
import SeoPage from '@/app/components/SeoPage'
import { industries, getIndustry } from '../data'

export const dynamicParams = false

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const ind = getIndustry(slug)
  if (!ind) return {}
  const canonical = `https://www.radhestudios.com/industries/${ind.slug}/`
  const title = `Digital Marketing for ${ind.name} in Jalna, CSN & Maharashtra — Radhe Studios`
  const description = `${ind.keyword[0].toUpperCase() + ind.keyword.slice(1)} by Radhe Studios, Jalna: social media, reels, Google profile, SEO, ads, website and WhatsApp marketing for ${ind.audience} across Jalna, Chhatrapati Sambhajinagar, Marathwada and Maharashtra. Call +91 8010608195.`
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const ind = getIndustry(slug)
  if (!ind) notFound()
  const canonical = `https://www.radhestudios.com/industries/${ind.slug}/`
  const related = industries.filter((i) => i.slug !== ind.slug).slice(0, 4)

  return (
    <SeoPage
      eyebrow={`Industries We Serve · ${ind.name}`}
      title={`Digital Marketing for ${ind.name} in Jalna, CSN & Maharashtra`}
      intro={`Radhe Studios helps ${ind.audience} grow with ${ind.keyword} built for local search and social discovery. From our Jalna office we serve Chhatrapati Sambhajinagar (CSN), the wider Marathwada region and clients across Maharashtra — with content, Google visibility, ads and WhatsApp enquiry systems planned around how your customers actually decide.`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries We Serve', href: '/industries/' },
        { label: ind.name },
      ]}
      canonical={canonical}
      stats={[
        { value: ind.name, label: `Industry focus: ${ind.audience}` },
        { value: 'Jalna + CSN', label: 'Based in Jalna, serving Chhatrapati Sambhajinagar and Marathwada' },
        { value: 'Google + Reels', label: 'Local search visibility plus Instagram and YouTube content' },
        { value: '24/7', label: 'WhatsApp support for enquiries and campaign updates' },
      ]}
      sections={[
        {
          heading: `The ${ind.name} Marketing Challenge`,
          paragraphs: [ind.challengeIntro],
          bullets: ind.challenges,
        },
        {
          heading: `Our Services for ${ind.name}`,
          paragraphs: [
            `Every ${ind.name.toLowerCase()} plan starts with your customer journey: how people search, what proof they check, and what makes them call, visit or enquire on WhatsApp. We then combine the services below into one monthly system, so your Google profile, Instagram, website and ads tell the same story instead of working in isolation.`,
          ],
          bullets: ind.services,
        },
        {
          heading: `Content Ideas That Work for ${ind.name}`,
          paragraphs: [
            `Content is planned around your season, offers and customer questions — in English, Hindi or Marathi as your audience prefers. These formats consistently suit ${ind.name.toLowerCase()} businesses in Jalna and Marathwada:`,
          ],
          bullets: ind.contentIdeas,
        },
        {
          heading: 'How We Work',
          paragraphs: [
            'We begin with a review of your Google profile, Instagram, website and competitors in your city. Then we agree a monthly calendar: content shoots, posts and reels, Google updates, ad campaigns and WhatsApp follow-up. You approve content before publishing, and we report what was published, what enquiries came in and what we will improve next month — in plain language, without inflated claims.',
          ],
          bullets: [
            'Audit of Google profile, social media, website and local competitors',
            'Monthly content and campaign calendar shared for your approval',
            'Shoot, design, editing, captions and posting handled by our team',
            'Ads and WhatsApp enquiry flow set up with clear tracking',
            'Monthly review of visibility, enquiries and next steps',
          ],
        },
        {
          heading: `Why ${ind.name} Businesses Choose Radhe Studios`,
          paragraphs: [
            `Radhe Studios is a branding and marketing agency based in Jalna, with political media, business marketing and influencer marketing through Radhe Talent under one roof. That mix matters for ${ind.name.toLowerCase()}: we can create the content, run the ads, manage creators and keep your Google presence accurate, instead of you coordinating four separate freelancers. Our public case studies — political profiles, client websites and retail social media — show the standard of work with honest, verifiable figures.`,
            'We serve Jalna first, then Chhatrapati Sambhajinagar, Marathwada and Maharashtra, in that order of focus. Pricing is customised to scope and shared in a clear written proposal; we do not quote fixed packages without understanding your business, and we never guarantee rankings, sales or viral reach.',
          ],
        },
      ]}
      faqs={[
        { q: ind.faqQ, a: ind.faqA },
        {
          q: `Do you work with ${ind.name.toLowerCase()} businesses outside Jalna?`,
          a: 'Yes. We are based in Jalna and serve Chhatrapati Sambhajinagar, Beed, Parbhani, Nanded, Latur and clients across Maharashtra. Content and campaigns can be planned remotely, with shoots scheduled as needed.',
        },
        {
          q: 'What does digital marketing cost?',
          a: 'Pricing depends on scope: content volume, shoots, ads management and website work. After a short discussion we share a clear written proposal. Call or WhatsApp +91 8010608195 to start.',
        },
        {
          q: 'How do we start?',
          a: 'Share your business name, city and current Google or Instagram profile on WhatsApp. We review your presence and competitors, then propose a practical monthly plan for your industry.',
        },
      ]}
      links={[
        { label: 'All Industries We Serve', href: '/industries/' },
        { label: 'Business Marketing', href: '/services/business-marketing/' },
        { label: 'Social Media Marketing', href: '/services/social-media-marketing/' },
        { label: 'SEO Services', href: '/services/seo/' },
        { label: 'Google Ads', href: '/services/google-ads/' },
        { label: 'Content Creation', href: '/services/content-creation/' },
        { label: 'Digital Marketing Agency in Jalna', href: '/digital-marketing-agency-jalna/' },
        { label: 'Digital Marketing Agency in CSN', href: '/digital-marketing-agency-chhatrapati-sambhajinagar/' },
        { label: 'Our Work & Case Studies', href: '/work/' },
        ...related.map((r) => ({ label: `Marketing for ${r.name}`, href: `/industries/${r.slug}/` })),
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Digital Marketing for ${ind.name}`,
        serviceType: ind.keyword,
        url: canonical,
        provider: {
          '@type': 'ProfessionalService',
          name: 'Radhe Studios',
          url: 'https://www.radhestudios.com/',
          telephone: '+91 8010608195',
          email: 'info@radhestudios.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: "Shop No. 1, Shakun Plaza, near Domino's, Mahyco Colony",
            addressLocality: 'Jalna',
            addressRegion: 'Maharashtra',
            postalCode: '431203',
            addressCountry: 'IN',
          },
        },
        areaServed: ['Jalna', 'Chhatrapati Sambhajinagar', 'Marathwada', 'Maharashtra'],
        audience: { '@type': 'BusinessAudience', audienceType: ind.audience },
      }}
      ctaTitle={`Grow your ${ind.name.toLowerCase()} business with Radhe Studios.`}
    />
  )
}
