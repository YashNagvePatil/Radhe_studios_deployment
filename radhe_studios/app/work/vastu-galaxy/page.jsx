import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/vastu-galaxy/'

export const metadata = {
  title: 'Vastu Galaxy Website Case Study — Chhatrapati Sambhajinagar',
  description:
    'Website case study: Radhe Studios created vastugalaxy.in for Vastu Galaxy, a vastu consultation practice in Chhatrapati Sambhajinagar — clear services, trust and easy enquiries.',
  alternates: { canonical },
  openGraph: {
    title: 'Vastu Galaxy Website Case Study — Radhe Studios',
    description:
      'How Radhe Studios built the Vastu Galaxy website to present consultation services clearly and make enquiries easy.',
    url: canonical,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vastu Galaxy Website Case Study — Radhe Studios',
    description: 'Website design and development for Vastu Galaxy, Chhatrapati Sambhajinagar, by Radhe Studios.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Website Development Case Study"
      title="Vastu Galaxy Website Case Study"
      intro="Radhe Studios created the website for Vastu Galaxy, a vastu consultation practice in Chhatrapati Sambhajinagar, live at vastugalaxy.in. The goal was simple and practical: present consultation services clearly, build trust with first-time visitors, and make it easy to enquire. This page describes the work honestly, without invented traffic, ranking or enquiry numbers."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Work', href: '/work/' },
        { label: 'Vastu Galaxy' },
      ]}
      stats={[
        { value: 'Live Website', label: 'vastugalaxy.in — created by Radhe Studios' },
        { value: 'CSN', label: 'Chhatrapati Sambhajinagar, Maharashtra — client location' },
        { value: 'Consultation', label: 'Vastu services presented clearly for first-time visitors' },
        { value: 'Enquiry-First', label: 'Contact routes kept visible and simple' },
      ]}
      sections={[
        {
          heading: 'The Client',
          paragraphs: [
            'Vastu Galaxy offers vastu consultation from Chhatrapati Sambhajinagar, helping clients with homes, plots, offices and commercial spaces. Consultation is a trust-based service: before someone calls, they want to understand who they are consulting, what services are offered, how a consultation works and how to reach the practice. A website for this kind of practice has to answer those questions calmly and clearly, without exaggeration.',
          ],
        },
        {
          heading: 'The Challenge',
          paragraphs: [
            'Most vastu enquiries begin with a search or shared link, often on mobile. A slow, cluttered or vague website sends visitors to the next name. The challenge was a professional site explaining services plainly, working well on mobile, and turning visitors into enquiries.',
          ],
        },
        {
          heading: 'Our Approach',
          paragraphs: [
            'The site answers first-time visitors\u2019 questions: What services are offered? For home, office or plot? How does consultation start? How do I enquire? Language stays simple, design calm, and contact options easy to find on every page.',
          ],
          bullets: [
            'Service presentation in plain, visitor-friendly language',
            'Mobile-first layout, since most local searches happen on phones',
            'Clear enquiry routes visible across the site',
            'Calm, credible design suited to a consultation practice',
            'Foundations laid for local SEO as content grows',
          ],
        },
        {
          heading: 'What We Did',
          paragraphs: [
            'Radhe Studios designed and developed the Vastu Galaxy website at vastugalaxy.in. The site presents the practice and its consultation services, introduces the brand professionally, and gives visitors a direct way to enquire. As with every website we build, the structure is kept ready for growth: service pages can be expanded, local search content for Chhatrapati Sambhajinagar can be added, and enquiry tracking can be layered in as the practice scales its marketing.',
          ],
        },
        {
          heading: 'Deliverables',
          bullets: [
            'Website design and development for vastugalaxy.in',
            'Service and brand presentation pages',
            'Mobile-responsive layout for phone-first visitors',
            'Enquiry-focused contact routes',
            'A structure ready for local SEO and content expansion',
          ],
          paragraphs: [
            'We do not publish traffic, ranking or enquiry figures for this project, because those numbers belong to the client\u2019s own analytics. The deliverable itself is public: anyone can visit vastugalaxy.in and judge the work directly.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Can Radhe Studios build a website for our consultation or professional practice?',
          a: 'Yes — websites that explain your offering clearly and make enquiries easy, as for Vastu Galaxy. Share your services for a proposed structure.',
        },
        {
          q: 'How do we start a website project?',
          a: 'Call or WhatsApp +91 8010608195, or email info@radhestudios.com. We then share a written scope and timeline.',
        },
        {
          q: 'What does a business website cost?',
          a: 'Pricing is customised to scope: pages, content, features and support. You receive a clear written proposal after the first discussion.',
        },
        {
          q: 'Can you also help the website rank on Google locally?',
          a: 'Yes — local SEO, city service pages and Google Business Profile optimisation after launch, with honest timelines, not instant-ranking promises.',
        },
      ]}
      externalLinks={[
        { label: 'View Live Website — vastugalaxy.in', href: 'https://vastugalaxy.in/', description: 'Customer website created by Radhe Studios for Vastu Galaxy, Chhatrapati Sambhajinagar.' },
      ]}
      links={[
        { label: 'Website Development', href: '/services/website-development/' },
        { label: 'SEO Services', href: '/services/seo/' },
        { label: 'Branding', href: '/services/branding/' },
        { label: 'Digital Marketing Agency in Chhatrapati Sambhajinagar', href: '/digital-marketing-agency-chhatrapati-sambhajinagar/' },
        { label: 'Google Business Profile Checklist (Blog)', href: '/blog/google-business-profile-checklist/' },
        { label: 'All Work', href: '/work/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Vastu Galaxy Website',
        url: 'https://vastugalaxy.in/',
        creator: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        about: {
          '@type': 'LocalBusiness',
          name: 'Vastu Galaxy',
          description: 'Vastu consultation, Chhatrapati Sambhajinagar',
          url: 'https://vastugalaxy.in/',
        },
      }}
      canonical={canonical}
      ctaTitle="Want a website that turns visitors into enquiries?"
    />
  )
}
