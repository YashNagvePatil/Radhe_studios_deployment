import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/kailash-gorantyal/'

export const metadata = {
  title: 'Kailash Gorantyal Political Media Case Study, Jalna',
  description:
    'Political media case study by Radhe Studios, Jalna for Kailash Gorantyal, former MLA: daily reels, visit coverage and Marathi captions for the verified @kailash__gorantyal_official profile, 21,898 public followers checked 27 December 2026.',
  alternates: { canonical },
  openGraph: {
    title: 'Kailash Gorantyal Case Study — Radhe Studios',
    description:
      'How Radhe Studios runs political media for Kailash Gorantyal in Jalna: reels, visit coverage, Marathi captions and content planning, with public sampled figures only.',
    url: canonical,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kailash Gorantyal Case Study — Radhe Studios',
    description:
      'Political reels, visit coverage and Marathi captions for a Jalna leader, with public sampled Instagram figures.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Political Marketing Case Study"
      title="Kailash Gorantyal — Political Media Case Study, Jalna"
      intro="Radhe Studios manages political media for Kailash Gorantyal, former MLA from Jalna — daily reels, visit coverage, Marathi captions and content planning for his verified Instagram profile. Figures here are public Instagram numbers checked on 27 December 2026. We do not invent growth numbers, results or testimonials."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Work', href: '/work/' },
        { label: 'Kailash Gorantyal' },
      ]}
      stats={[
        { value: '21,898', label: 'Followers on @kailash__gorantyal_official — public, 27 Dec 2026' },
        { value: 'Verified', label: 'Official Instagram profile of a former MLA, Jalna' },
        { value: 'Daily Reels', label: 'Visit and programme coverage published consistently' },
        { value: 'Marathi', label: 'Captions written for Jalna supporters' },
      ]}
      sections={[
        {
          heading: 'The Client',
          paragraphs: [
            'Kailash Gorantyal is a former MLA from Jalna and one of the main political media clients of Radhe Studios in Jalna. His verified Instagram profile, @kailash__gorantyal_official, had 21,898 followers when checked on 27 December 2026. For a public leader, the profile is where supporters, party workers and local media check daily activity first, so it has to look active, current and credible every single day.',
          ],
        },
        {
          heading: 'The Challenge',
          paragraphs: [
            'Political work moves fast: visits, meetings and public programmes happen daily, and supporters expect to see that work the same day, in Marathi, in a format they actually watch. A profile that posts late or only posts posters quickly stops looking active, even when ground work is happening. The challenge was turning daily activity into consistent, watchable reels without losing the leader’s voice or factual accuracy on names, places and programme details.',
          ],
        },
        {
          heading: 'Our Approach',
          paragraphs: [
            'We built a daily content system around the leader’s actual schedule. Visit footage becomes short reels with a clear opening hook, on-screen context for place and purpose, and Marathi captions written for local supporters. Content is planned around the week’s visits and local issues, and captions are checked for names, places and facts before publishing.',
          ],
          bullets: [
            'Daily political reels from visits, meetings and public programmes',
            'Marathi captions written in the leader’s voice for Jalna supporters',
            'Content planning around the weekly schedule and local issues',
            'Consistent posting discipline so the profile always looks active',
            'Public performance checked from visible figures, not vanity claims',
          ],
        },
        {
          heading: 'What We Did',
          paragraphs: [
            'Radhe Studios handles the workflow end to end: planning coverage, editing reels, writing Marathi captions and hashtags, and publishing on schedule. The work sits inside our wider Jalna political media system, which also covers Akshay Gorantyal — together the three Gorantyal profiles total 33,986 public followers, with audience overlap possible, and 17 sampled public reels recorded 268,697 plays in a sample checked on 27 December 2026. Those combined and sampled figures are labelled as such on our political case studies page; this page reports Kailash Gorantyal’s own public profile figure separately.',
          ],
        },
        {
          heading: 'Deliverables',
          bullets: [
            'Political media management for a verified leader profile',
            'Short-form reels from daily visits and programmes',
            'Marathi captions, hooks and hashtags for every post',
            'Weekly content planning aligned to the leader’s schedule',
            'Ongoing profile upkeep so the public presence stays current',
          ],
          paragraphs: [
            'We publish no growth percentages, election claims or testimonials. Prospective clients can judge the public profile, reels and captions directly through the Instagram portfolio link on this page.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Can Radhe Studios manage political media for our leader or party profile?',
          a: 'Yes — daily reels, visit coverage, Marathi captions and content planning, as for Kailash Gorantyal. Share your profile and schedule and we will explain the workflow.',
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
          a: 'The follower figure is a public Instagram number checked on 27 December 2026. Combined and sampled figures are labelled where used and are not total reach.',
        },
      ]}
      externalLinks={[
        { label: 'View Instagram Portfolio — @kailash__gorantyal_official', href: 'https://www.instagram.com/kailash__gorantyal_official', description: 'Kailash Gorantyal, former MLA Jalna — reels and visit coverage managed by Radhe Studios.' },
      ]}
      links={[
        { label: 'Akshay Gorantyal Case Study', href: '/work/akshay-gorantyal/' },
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
        headline: 'Kailash Gorantyal — Political Media Case Study, Jalna',
        url: canonical,
        author: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        about: { '@type': 'Person', name: 'Kailash Gorantyal', description: 'Former MLA, Jalna' },
      }}
      canonical={canonical}
      ctaTitle="Want this political media system?"
    />
  )
}
