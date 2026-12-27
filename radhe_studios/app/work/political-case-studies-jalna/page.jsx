import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/political-case-studies-jalna/'

export const metadata = {
  title: 'Political Media Case Studies, Jalna — Gorantyal Profiles',
  description:
    'Political media case study by Radhe Studios, Jalna: daily reels, visit coverage and Marathi captions for Kailash Gorantyal and Akshay Gorantyal, with public sampled Instagram figures checked on 27 December 2026.',
  alternates: { canonical },
  openGraph: {
    title: 'Political Media Case Studies, Jalna — Radhe Studios',
    description:
      'How Radhe Studios runs political media for Jalna profiles: reels, Marathi captions and content planning, with public sampled figures only.',
    url: canonical,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Political Media Case Studies, Jalna — Radhe Studios',
    description:
      'Political reels, visit coverage and Marathi captions for Jalna leaders, with public sampled Instagram figures.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Political Marketing Case Study"
      title="Political Media Case Studies, Jalna"
      intro="Radhe Studios manages political media for Jalna leaders Kailash Gorantyal and Akshay Gorantyal — daily reels, visit coverage, Marathi captions and content planning. The figures on this page are public Instagram numbers checked on 27 December 2026, with reel plays sampled from publicly visible reels. We do not invent growth numbers, results or testimonials."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Work', href: '/work/' },
        { label: 'Political Case Studies, Jalna' },
      ]}
      stats={[
        { value: '21,898', label: 'Followers on @kailash__gorantyal_official (verified, former MLA Jalna) — public, 27 Dec 2026' },
        { value: '9,080 + 3,008', label: 'Followers on @akshay_gorantyal_official and @akshaygorantyalforjalna — public, 27 Dec 2026' },
        { value: '33,986', label: 'Combined followers across the three profiles (audience overlap possible)' },
        { value: '268,697', label: 'Plays across 17 sampled public reels with visible play data — sampled, 27 Dec 2026' },
      ]}
      sections={[
        {
          heading: 'The Clients',
          paragraphs: [
            'Kailash Gorantyal is a former MLA from Jalna. His verified Instagram profile, @kailash__gorantyal_official, had 21,898 followers when checked on 27 December 2026. Akshay Gorantyal is a Nagar Sevak (corporator) in the Jalna Municipal Corporation. He has two public profiles: @akshay_gorantyal_official with 9,080 followers and @akshaygorantyalforjalna with 3,008 followers, whose bio credits management to @radhe_studios. Together the three profiles total 33,986 followers, although some people follow more than one profile, so the unique audience will be smaller.',
          ],
        },
        {
          heading: 'The Challenge',
          paragraphs: [
            'Political work moves fast: visits, meetings and public programmes happen daily, and supporters expect to see that work the same day, in Marathi, in a format they actually watch. A profile that posts late or only posts posters quickly stops looking active, even when ground work is happening. The challenge was turning daily activity into consistent, watchable reels without losing the leader\u2019s voice or factual accuracy.',
          ],
        },
        {
          heading: 'Our Approach',
          paragraphs: [
            'We built a daily content system around the leaders\u2019 actual schedule. Visit footage becomes short reels with a clear opening hook, on-screen context for place and purpose, and Marathi captions written for local supporters. Content is planned around the week\u2019s visits, and captions are checked for names, places and facts before publishing.',
          ],
          bullets: [
            'Daily political reels from visits, meetings and public programmes',
            'Marathi captions written in the leader\u2019s voice for Jalna supporters',
            'Content planning around the weekly schedule and local issues',
            'Consistent posting discipline so profiles always look active',
            'Public performance checked from visible plays, not vanity claims',
          ],
        },
        {
          heading: 'What We Did',
          paragraphs: [
            'Radhe Studios handles the workflow end to end: planning coverage, editing reels, writing Marathi captions and hashtags, and publishing on schedule. The @akshaygorantyalforjalna bio publicly credits management to @radhe_studios. In a sample checked on 27 December 2026, 17 sampled reels with visible play data recorded 268,697 plays — a sampled public figure, not total reach.',
          ],
        },
        {
          heading: 'Deliverables',
          bullets: [
            'Political media management for Jalna leader profiles',
            'Short-form reels from daily visits and programmes',
            'Marathi captions, hooks and hashtags for every post',
            'Weekly content planning aligned to the leader\u2019s schedule',
            'Ongoing profile upkeep so the public presence stays current',
          ],
          paragraphs: [
            'We publish no growth percentages, election claims or testimonials. Prospective clients can judge the public profiles, reels and captions directly.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Can Radhe Studios manage political media for our leader or party profile?',
          a: 'Yes — daily reels, visit coverage, Marathi captions and content planning, as for the Gorantyal profiles. Share your profile and schedule and we will explain the workflow.',
        },
        {
          q: 'How do we start?',
          a: 'Call or WhatsApp +91 8010608195, or email info@radhestudios.com. We study the schedule, constituency and profiles, then propose a scope.',
        },
        {
          q: 'What does political media management cost?',
          a: 'Pricing is customised to scope: profiles, coverage, editing volume and travel. You receive a clear written proposal after the first discussion.',
        },
        {
          q: 'Are the numbers on this page verified?',
          a: 'Public Instagram figures checked on 27 December 2026. Combined followers may overlap; sampled plays are not total reach.',
        },
      ]}
      externalLinks={[
        { label: 'View Instagram Portfolio — @kailash__gorantyal_official', href: 'https://www.instagram.com/kailash__gorantyal_official', description: 'Kailash Gorantyal, former MLA Jalna — reels and visit coverage managed by Radhe Studios.' },
        { label: 'View Instagram Portfolio — @akshay_gorantyal_official', href: 'https://www.instagram.com/akshay_gorantyal_official', description: 'Akshay Gorantyal — political reels and content by Radhe Studios.' },
        { label: 'View Instagram Portfolio — @akshaygorantyalforjalna', href: 'https://www.instagram.com/akshaygorantyalforjalna', description: 'Akshay Gorantyal for Jalna — bio credits management to @radhe_studios.' },
      ]}
      links={[
        { label: 'Kailash Gorantyal Case Study', href: '/work/kailash-gorantyal/' },
        { label: 'Akshay Gorantyal Case Study', href: '/work/akshay-gorantyal/' },
        { label: 'Political Marketing Service', href: '/services/political-marketing/' },
        { label: 'Content Creation', href: '/services/content-creation/' },
        { label: 'Social Media Marketing', href: '/services/social-media-marketing/' },
        { label: 'Digital Marketing Agency in Jalna', href: '/digital-marketing-agency-jalna/' },
        { label: 'Marathi Political Reel Captions (Blog)', href: '/blog/political-reel-captions-marathi/' },
        { label: 'All Work', href: '/work/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Political Media Case Studies, Jalna',
        url: canonical,
        author: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        about: [
          { '@type': 'Person', name: 'Kailash Gorantyal', description: 'Former MLA, Jalna' },
          { '@type': 'Person', name: 'Akshay Gorantyal', description: 'Nagar Sevak, Jalna Municipal Corporation' },
        ],
      }}
      canonical={canonical}
      ctaTitle="Want this political media system?"
    />
  )
}
