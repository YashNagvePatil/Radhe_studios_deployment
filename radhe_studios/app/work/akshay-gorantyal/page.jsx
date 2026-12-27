import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/akshay-gorantyal/'

export const metadata = {
  title: 'Akshay Gorantyal Political Media Case Study, Jalna',
  description:
    'Political media case study by Radhe Studios, Jalna for Akshay Gorantyal, Nagar Sevak: daily reels, visit coverage and Marathi captions for @akshay_gorantyal_official (9,080) and @akshaygorantyalforjalna (3,008), public figures checked 27 December 2026.',
  alternates: { canonical },
  openGraph: {
    title: 'Akshay Gorantyal Case Study — Radhe Studios',
    description:
      'How Radhe Studios runs political media for Akshay Gorantyal in Jalna: reels, visit coverage, Marathi captions and content planning, with public sampled figures only.',
    url: canonical,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akshay Gorantyal Case Study — Radhe Studios',
    description:
      'Political reels, visit coverage and Marathi captions for a Jalna Nagar Sevak, with public sampled Instagram figures.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Political Marketing Case Study"
      title="Akshay Gorantyal — Political Media Case Study, Jalna"
      intro="Radhe Studios manages political media for Akshay Gorantyal, Nagar Sevak in the Jalna Municipal Corporation — daily reels, visit coverage, Marathi captions and content planning across his two public Instagram profiles. Figures here are public Instagram numbers checked on 27 December 2026, with reel plays sampled and labelled. We do not invent growth numbers, results or testimonials."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Work', href: '/work/' },
        { label: 'Akshay Gorantyal' },
      ]}
      stats={[
        { value: '9,080', label: 'Followers on @akshay_gorantyal_official — public, 27 Dec 2026' },
        { value: '3,008', label: 'Followers on @akshaygorantyalforjalna — public, 27 Dec 2026' },
        { value: 'Nagar Sevak', label: 'Jalna Municipal Corporation, per profile bio' },
        { value: 'Daily Reels', label: 'Visit coverage with Marathi captions, published consistently' },
      ]}
      sections={[
        {
          heading: 'The Client',
          paragraphs: [
            'Akshay Gorantyal is a Nagar Sevak (corporator) in the Jalna Municipal Corporation and one of the main political media clients of Radhe Studios in Jalna. He has two public Instagram profiles: @akshay_gorantyal_official with 9,080 followers and @akshaygorantyalforjalna with 3,008 followers, both checked on 27 December 2026. The @akshaygorantyalforjalna bio publicly credits management to @radhe_studios. Ward-level work is judged daily by local residents, so the profiles must show real, current activity — not occasional posters.',
          ],
        },
        {
          heading: 'The Challenge',
          paragraphs: [
            'Municipal work is daily and local: ward visits, civic issues, meetings and public programmes, often with same-day updates expected by residents. Supporters follow in Marathi and watch short reels, not long announcements. The challenge was a consistent daily system across two profiles — footage turned into watchable reels quickly, captions in the leader’s voice, and facts checked before publishing — without either profile ever looking inactive.',
          ],
        },
        {
          heading: 'Our Approach',
          paragraphs: [
            'We built a daily content system around the leader’s actual schedule. Visit footage becomes short reels with a clear opening hook, on-screen context for place and purpose, and Marathi captions written for Jalna supporters. Content is planned around the week’s visits and local issues, and both profiles are kept current with the same posting discipline.',
          ],
          bullets: [
            'Daily political reels from ward visits, meetings and programmes',
            'Marathi captions written in the leader’s voice for Jalna supporters',
            'Two profiles managed with one consistent content system',
            'Content planning around the weekly schedule and local issues',
            'Public performance checked from visible figures, not vanity claims',
          ],
        },
        {
          heading: 'What We Did',
          paragraphs: [
            'Radhe Studios handles the workflow end to end: planning coverage, editing reels, writing Marathi captions and hashtags, and publishing on schedule. The @akshaygorantyalforjalna bio credits management to @radhe_studios. In a sample checked on 27 December 2026, 17 sampled public reels across the Gorantyal political profiles recorded 268,697 plays — a sampled public figure across the combined political work, not total reach and not attributed to one profile alone. Combined followers across the three Gorantyal profiles total 33,986, with audience overlap possible.',
          ],
        },
        {
          heading: 'Deliverables',
          bullets: [
            'Political media management for two public leader profiles',
            'Short-form reels from daily visits and programmes',
            'Marathi captions, hooks and hashtags for every post',
            'Weekly content planning aligned to the leader’s schedule',
            'Ongoing profile upkeep so the public presence stays current',
          ],
          paragraphs: [
            'We publish no growth percentages, election claims or testimonials. Prospective clients can judge the public profiles, reels and captions directly through the Instagram portfolio links on this page.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Can Radhe Studios manage political media for our leader or party profile?',
          a: 'Yes — daily reels, visit coverage, Marathi captions and content planning, as for Akshay Gorantyal. Share your profile and schedule and we will explain the workflow.',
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
          a: 'Follower figures are public Instagram numbers checked on 27 December 2026. Sampled plays cover sampled reels across the combined Gorantyal profiles and are not total reach.',
        },
      ]}
      externalLinks={[
        { label: 'View Instagram Portfolio — @akshay_gorantyal_official', href: 'https://www.instagram.com/akshay_gorantyal_official', description: 'Akshay Gorantyal — political reels and content by Radhe Studios.' },
        { label: 'View Instagram Portfolio — @akshaygorantyalforjalna', href: 'https://www.instagram.com/akshaygorantyalforjalna', description: 'Akshay Gorantyal for Jalna — bio credits management to @radhe_studios.' },
      ]}
      links={[
        { label: 'Kailash Gorantyal Case Study', href: '/work/kailash-gorantyal/' },
        { label: 'Political Case Studies, Jalna', href: '/work/political-case-studies-jalna/' },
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
        headline: 'Akshay Gorantyal — Political Media Case Study, Jalna',
        url: canonical,
        author: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        about: { '@type': 'Person', name: 'Akshay Gorantyal', description: 'Nagar Sevak, Jalna Municipal Corporation' },
      }}
      canonical={canonical}
      ctaTitle="Want this political media system?"
    />
  )
}
