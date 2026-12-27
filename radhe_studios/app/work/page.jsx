import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/'

export const metadata = {
  title: 'Our Work & Case Studies — Radhe Studios, Jalna',
  description:
    'Case studies by Radhe Studios, Jalna: political media for Gorantyal profiles, websites for Vastu Galaxy and Route Pipe Works, and fashion retail social media for Vandana Readymade & Sarees. Public sampled figures only.',
  alternates: { canonical },
  openGraph: {
    title: 'Our Work & Case Studies — Radhe Studios',
    description:
      'Political media, website development and fashion retail social media case studies from Radhe Studios, Jalna — with honest public figures.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work & Case Studies — Radhe Studios',
    description: 'Selected work by category: political marketing, websites and retail social media, with public sampled figures only.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Work"
      title="Our Work & Case Studies"
      intro="Selected work by Radhe Studios, grouped by category: political media in Jalna, website development, and fashion retail social media. Every number on our case study pages is a public figure, sampled and dated — we do not invent growth percentages, sales claims or testimonials. Open any case study and verify the work yourself."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
      stats={[
        { value: '33,986', label: 'Combined followers across three Gorantyal political profiles — public, 27 Dec 2026 (overlap possible)' },
        { value: '268,697', label: 'Plays across 17 sampled public political reels — sampled, 27 Dec 2026' },
        { value: '2', label: 'Client websites live: vastugalaxy.in and routepipeworks.com' },
        { value: '30,115', label: 'Plays on the top sampled Vandana Readymade reel — public sampled, 27 Dec 2026' },
      ]}
      sections={[
        {
          heading: 'Political Marketing',
          paragraphs: [
            'Daily political media for Jalna leaders Kailash Gorantyal (former MLA, verified @kailash__gorantyal_official, 21,898 public followers) and Akshay Gorantyal (Nagar Sevak, Jalna Municipal Corporation; @akshay_gorantyal_official and @akshaygorantyalforjalna, whose bio credits management to @radhe_studios). Reels from daily visits, Marathi captions and content planning, with 268,697 plays sampled across 17 public reels. Read the full political case study, or the separate Kailash Gorantyal and Akshay Gorantyal case study pages, for the challenge, approach and deliverables.',
          ],
          bullets: ['Political media management', 'Daily visit reels', 'Marathi captions and content planning'],
        },
        {
          heading: 'Website Development',
          paragraphs: [
            'Vastu Galaxy (vastugalaxy.in) — a website for a vastu consultation practice in Chhatrapati Sambhajinagar, built to present services clearly and make enquiries easy. Route Pipe Works (routepipeworks.com) — a corporate website for a Jalna manufacturer of MS, SS and AS seamless pipes, built for product clarity, buyer verification and B2B enquiries. Both sites are live and public; we describe the work without invented traffic or ranking numbers.',
          ],
          bullets: ['Business and corporate websites', 'Mobile-responsive design', 'Enquiry-focused structure, ready for SEO'],
        },
        {
          heading: 'Fashion & Retail Social Media',
          paragraphs: [
            'Vandana Readymade & Sarees, Jalna (@vandana_readymade, 853 public followers, 70 posts) — Instagram reels and content planned around weddings, festivals and new collections. In a public sample, 8 reels recorded 41,055 plays and the top sampled reel reached 30,115 plays, travelling well beyond the follower base. We present sampled public figures exactly as sampled, never as sales claims.',
          ],
          bullets: ['Retail reels and content planning', 'Wedding and festival campaigns', 'Captions written for local shoppers'],
        },
        {
          heading: 'How We Work',
          paragraphs: [
            'Every engagement starts with understanding the business, audience and goal — not with a package. We then propose a written scope, create content or build the website in reviewable stages, publish on a consistent schedule, and review public performance honestly. If a number cannot be verified publicly or from your own records, we do not put it in a case study.',
          ],
          bullets: [
            'Understand: business, audience, competitors and goal',
            'Plan: written scope, content or website structure, timeline',
            'Create: reels, captions, design and development with reviews',
            'Publish & review: consistent posting, honest public reporting',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Are the results on your case study pages real?',
          a: 'The figures are public Instagram numbers, sampled and dated 27 December 2026, and labelled as sampled where they come from a sample of reels. We do not publish invented growth, sales or testimonial claims; website case studies link to the live sites so you can judge the work directly.',
        },
        {
          q: 'Can you do similar work for our business or profile?',
          a: 'Yes — political media, websites and retail social media are core Radhe Studios services. Share your profile or business details on a call and we will explain what a similar scope would look like for you.',
        },
        {
          q: 'How do we start?',
          a: 'Call or WhatsApp +91 8010608195, or write to info@radhestudios.com. We first understand your goal, then share a written proposal and scope before any work begins.',
        },
        {
          q: 'What does it cost?',
          a: 'Pricing is customised to the scope of work — profiles managed, content volume, website size and support. You receive a clear written proposal after the first discussion, with no hidden charges.',
        },
      ]}
      externalLinks={[
        { label: 'Instagram Portfolio — @kailash__gorantyal_official', href: 'https://www.instagram.com/kailash__gorantyal_official', description: 'Political media case study: Kailash Gorantyal, Jalna.' },
        { label: 'Instagram Portfolio — @akshay_gorantyal_official', href: 'https://www.instagram.com/akshay_gorantyal_official', description: 'Political media case study: Akshay Gorantyal, Jalna.' },
        { label: 'Instagram Portfolio — @akshaygorantyalforjalna', href: 'https://www.instagram.com/akshaygorantyalforjalna', description: 'Political media case study: Akshay Gorantyal for Jalna.' },
        { label: 'View Live Website — vastugalaxy.in', href: 'https://vastugalaxy.in/', description: 'Website development case study: Vastu Galaxy, Chhatrapati Sambhajinagar.' },
        { label: 'View Live Website — routepipeworks.com', href: 'https://www.routepipeworks.com/', description: 'Website development case study: Route Pipe Works, Jalna.' },
        { label: 'Instagram Portfolio — @vandana_readymade', href: 'https://www.instagram.com/vandana_readymade', description: 'Fashion retail social media case study: Vandana Readymade & Sarees, Jalna.' },
        { label: 'View Live Website — vandanareadymade.in', href: 'https://vandanareadymade.in/', description: 'Customer website linked from the Vandana Readymade Instagram profile.' },
      ]}
      links={[
        { label: 'Political Case Studies, Jalna', href: '/work/political-case-studies-jalna/' },
        { label: 'Kailash Gorantyal Case Study', href: '/work/kailash-gorantyal/' },
        { label: 'Akshay Gorantyal Case Study', href: '/work/akshay-gorantyal/' },
        { label: 'Vastu Galaxy Website', href: '/work/vastu-galaxy/' },
        { label: 'Route Pipe Works Website', href: '/work/route-pipe-works/' },
        { label: 'Vandana Readymade', href: '/work/vandana-readymade/' },
        { label: 'Political Marketing', href: '/services/political-marketing/' },
        { label: 'Website Development', href: '/services/website-development/' },
        { label: 'Social Media Marketing', href: '/services/social-media-marketing/' },
        { label: 'All Services', href: '/services/' },
        { label: "Industries We Serve", href: "/industries/" },
      { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Radhe Studios Work & Case Studies',
        url: canonical,
        about: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
      }}
      canonical={canonical}
      ctaTitle="Want your business in our next case study?"
    />
  )
}
