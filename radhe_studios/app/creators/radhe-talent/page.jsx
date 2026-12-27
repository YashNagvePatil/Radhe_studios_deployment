import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/creators/radhe-talent/'

export const metadata = {
  title: 'Radhe Talent — Influencer Marketing & Creator Management in Jalna',
  description:
    'Radhe Talent by Radhe Studios is an influencer marketing and creator management agency in Jalna serving CSN, Marathwada and Maharashtra: UGC creators, brand collaborations, reels, product integration and event coverage. Brands: collab@radhestudios.com · Creators: creators@radhestudios.com.',
  alternates: { canonical },
  openGraph: {
    title: 'Radhe Talent — Creator & Influencer Management',
    description:
      'Influencer campaigns, UGC, reels, product integration and event coverage through the growing Radhe Talent creator network.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Radhe Talent — Creator & Influencer Management',
    description: 'Creator collaborations for brands and creators, by Radhe Talent, a division of Radhe Studios.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Radhe Talent"
      title="Radhe Talent — Influencer Marketing & Creator Management in Jalna"
      intro="Radhe Talent is the creator and influencer management division of Radhe Studios, based in Jalna and serving Chhatrapati Sambhajinagar (CSN), Marathwada and Maharashtra. We connect brands with UGC creators and influencers for campaigns, reels and stories, product integration and reviews, and event coverage. Follow @radhetalent and @radhe_studios on Instagram. Brands: collab@radhestudios.com · Creators: creators@radhestudios.com · Call +91 8010608195 / +91 8669214333."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Creators', href: '/creators/' },
        { label: 'Radhe Talent' },
      ]}
      stats={[
        { value: '@radhetalent', label: 'Radhe Talent on Instagram' },
        { value: '50+ Creators', label: 'Creator network as listed in the Radhe Talent brochure' },
        { value: '8 Niches', label: 'Fashion, beauty, food, fitness, travel, tech/gaming, UGC and entertainment' },
        { value: 'For Brands', label: 'collab@radhestudios.com' },
        { value: 'For Creators', label: 'creators@radhestudios.com' },
      ]}
      externalLinks={[
        { label: 'Instagram — @radhetalent', href: 'https://www.instagram.com/radhetalent/', description: 'Radhe Talent creator and influencer profile' },
        { label: 'Instagram — @radhe_studios', href: 'https://www.instagram.com/radhe_studios/', description: 'Radhe Studios branding and marketing agency, Jalna' },
      ]}
      sections={[
        {
          heading: 'What Radhe Talent Does',
          paragraphs: [
            'Radhe Talent manages the full collaboration between a brand and a creator: understanding the campaign goal, shortlisting suitable creators from our growing creator network, agreeing the brief and deliverables, coordinating content creation and approvals, and reporting what was published. Brands get one accountable point of contact instead of chasing individual creators, and creators get clear briefs, fair communication and a professional process instead of vague DMs.',
          ],
          bullets: [
            'Influencer campaigns planned around your product and audience',
            'UGC (user-generated style content) for ads and social media',
            'Reels and stories created and published by creators',
            'Product integration and honest product reviews',
            'Event coverage by creators on the ground',
          ],
        },
        {
          heading: 'Creator Categories',
          paragraphs: [
            'Our growing creator network spans the categories brands ask for most. Whether you need a fashion creator for a launch, a food creator for a restaurant opening, a fitness creator for a wellness product or UGC creators for performance ads, we shortlist by niche, audience fit and content style — not by follower count alone.',
          ],
          bullets: ['Fashion', 'Beauty', 'Food', 'Fitness', 'Travel', 'Tech & gaming', 'UGC', 'Entertainment'],
        },
        {
          heading: 'For Brands',
          paragraphs: [
            'Tell us your product, target audience, city and campaign goal. We propose creator options with their profiles and content style, agree deliverables and timelines in writing, coordinate drafts and approvals, and share a simple report of published content. Campaigns can be a single creator post or a coordinated multi-creator push around a launch, opening or festive season.',
          ],
          bullets: [
            'Creator shortlists matched to niche, audience and budget',
            'Written briefs, deliverables and timelines before work starts',
            'Content approval coordination and publishing follow-up',
            'Simple reporting of what was published and where',
            'Contact: collab@radhestudios.com · +91 8010608195 · +91 8669214333',
          ],
        },
        {
          heading: 'For Creators',
          paragraphs: [
            'If you create content in fashion, beauty, food, fitness, travel, tech, UGC or entertainment and want brand collaborations handled professionally, join the Radhe Talent network. Share your profile, niche, city and audience details, and we will reach out when a brand brief fits your content. You receive clear briefs and agreed deliverables before you create anything.',
          ],
          bullets: [
            'Brand briefs matched to your niche and audience',
            'Clear deliverables and timelines agreed upfront',
            'Professional communication through one team',
            'Long-term collaboration opportunities as brands return',
            'Contact: creators@radhestudios.com · +91 8010608195 · +91 8669214333',
          ],
        },
        {
          heading: 'Influencer Marketing in Jalna, CSN and Maharashtra',
          paragraphs: [
            'Radhe Talent is based at the Radhe Studios office in Jalna and manages creator campaigns for brands in Jalna, Chhatrapati Sambhajinagar (CSN), Beed, Parbhani, Nanded, Latur, Nashik, Pune, Mumbai and across Maharashtra. Local creators understand Marathi audiences, festive seasons and city-level buying behaviour, which matters for store openings, jewellery and fashion launches, restaurants, coaching institutes and local brands. We do not claim offices in other cities; campaigns are managed from Jalna with creators matched to your target city.',
          ],
          bullets: [
            'Step 1: Brand brief — product, audience, city, goal and timeline',
            'Step 2: Creator shortlist by niche, audience fit and content style',
            'Step 3: Written deliverables, usage and timelines agreed upfront',
            'Step 4: Content creation, brand approval and publishing coordination',
            'Step 5: Simple report of published reels, stories and UGC',
          ],
        },
      ]}
      faqs={[
        {
          q: 'How does a brand start a creator campaign with Radhe Talent?',
          a: 'Write to collab@radhestudios.com or call +91 8010608195 / +91 8669214333 with your product, audience, city and goal. We will propose suitable creators, deliverables and a written campaign scope before anything is created.',
        },
        {
          q: 'How do creators join Radhe Talent?',
          a: 'Write to creators@radhestudios.com with your Instagram profile, niche, city and audience details, or apply through the Creators page. We review fit and reach out when a brand brief matches your content.',
        },
        {
          q: 'What does an influencer campaign cost?',
          a: 'Pricing is customised to the campaign — creator profiles, number of creators, content format and usage. You receive a clear written proposal after the first discussion; there is no fixed rate card because every creator and campaign is different.',
        },
        {
          q: 'Which categories of creators do you work with?',
          a: 'Fashion, beauty, food, fitness, travel, tech and gaming, UGC and entertainment. If your category is different, ask us — the network is growing and we will tell you honestly whether we have the right fit.',
        },
        {
          q: 'Do you manage influencer campaigns outside Jalna?',
          a: 'Yes. Campaigns are managed from Jalna for brands in Chhatrapati Sambhajinagar (CSN), Marathwada, Pune, Mumbai and across Maharashtra, with creators matched to the target city and audience.',
        },
      ]}
      links={[
        { label: 'Influencer Marketing Service', href: '/services/influencer-marketing/' },
        { label: 'Join as a Creator', href: '/creators/' },
        { label: 'Content Creation', href: '/services/content-creation/' },
        { label: 'Our Work', href: '/work/' },
        { label: 'Digital Marketing Agency Jalna', href: '/digital-marketing-agency-jalna/' },
        { label: 'Digital Marketing Agency CSN', href: '/digital-marketing-agency-chhatrapati-sambhajinagar/' },
        { label: 'Instagram Reels for Local Business', href: '/blog/instagram-reels-for-local-business/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Radhe Talent',
        description: 'Creator and influencer management division of Radhe Studios',
        url: canonical,
        parentOrganization: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        email: 'collab@radhestudios.com',
        telephone: '+91 8010608195',
        sameAs: ['https://www.instagram.com/radhetalent/', 'https://www.instagram.com/radhe_studios/'],
        areaServed: ['Jalna', 'Chhatrapati Sambhajinagar', 'Marathwada', 'Maharashtra'].map((name) => ({ '@type': 'Place', name })),
        makesOffer: { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Influencer marketing and creator management', serviceType: 'Influencer Marketing' } },
        address: {
          '@type': 'PostalAddress',
          streetAddress: "Shop No. 1, Shakun Plaza, near Domino's",
          addressLocality: 'Jalna',
          postalCode: '431203',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      }}
      canonical={canonical}
      ctaTitle="Planning a creator campaign? Talk to Radhe Talent."
    />
  )
}
