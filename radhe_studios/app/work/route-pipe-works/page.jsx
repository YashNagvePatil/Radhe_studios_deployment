import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/work/route-pipe-works/'

export const metadata = {
  title: 'Route Pipe Works Website Case Study — Jalna Pipe Manufacturer',
  description:
    'Website case study: Radhe Studios created routepipeworks.com for Route Pipe Works, a Jalna manufacturer of MS, SS and AS seamless pipes — product clarity, trust and B2B enquiries.',
  alternates: { canonical },
  openGraph: {
    title: 'Route Pipe Works Website Case Study — Radhe Studios',
    description:
      'How Radhe Studios built a corporate website for a Jalna seamless pipe manufacturer, focused on product clarity and B2B enquiries.',
    url: canonical,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Route Pipe Works Website Case Study — Radhe Studios',
    description: 'Corporate website for Route Pipe Works, Jalna manufacturer of MS, SS and AS seamless pipes.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Website Development Case Study"
      title="Route Pipe Works Website Case Study"
      intro="Radhe Studios created the corporate website for Route Pipe Works, a Jalna manufacturer of MS, SS and AS seamless pipes, live at routepipeworks.com. The website presents products, company credibility and enquiry routes clearly for B2B buyers. This page describes the work honestly, without invented traffic, ranking or enquiry numbers."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Work', href: '/work/' },
        { label: 'Route Pipe Works' },
      ]}
      stats={[
        { value: 'Live Website', label: 'routepipeworks.com — created by Radhe Studios' },
        { value: 'Jalna', label: 'Manufacturing base, Maharashtra' },
        { value: 'MS · SS · AS', label: 'Seamless pipe categories presented on the site' },
        { value: 'B2B Enquiries', label: 'Contact routes built for industrial buyers' },
      ]}
      sections={[
        {
          heading: 'The Client',
          paragraphs: [
            'Route Pipe Works is a manufacturer based in Jalna, producing MS (mild steel), SS (stainless steel) and AS (alloy steel) seamless pipes for industrial buyers. In B2B manufacturing, the website is often the first credibility check: a purchase manager who receives a quotation or a reference will open the company website to confirm that the manufacturer is real, understands the product range and can be contacted easily.',
          ],
        },
        {
          heading: 'The Challenge',
          paragraphs: [
            'Industrial buyers verify, they do not browse. They want clear product categories and a direct enquiry route; a vague website creates doubt when trust is being decided. The challenge was presenting Route Pipe Works as a serious Jalna manufacturer, product clarity first.',
          ],
        },
        {
          heading: 'Our Approach',
          paragraphs: [
            'The site follows how B2B buyers read: company introduction, MS, SS and AS seamless pipe categories presented distinctly, and clear enquiry routes. Design is corporate and restrained, working across desktop and mobile.',
          ],
          bullets: [
            'Product categories organised by MS, SS and AS seamless pipes',
            'Corporate presentation that supports buyer verification',
            'Direct enquiry routes for industrial requirements',
            'Responsive layout for desktop and mobile checking',
            'Structure ready for product-page and SEO expansion',
          ],
        },
        {
          heading: 'What We Did',
          paragraphs: [
            'Radhe Studios designed and developed the Route Pipe Works website at routepipeworks.com. The site introduces the company, presents its seamless pipe range by material category, and gives buyers a straightforward way to make contact. The foundation is ready to grow with the business: detailed product specification pages, application industries and search content for buyers looking for seamless pipe manufacturers can be added over time without rebuilding the site.',
          ],
        },
        {
          heading: 'Deliverables',
          bullets: [
            'Corporate website design and development for routepipeworks.com',
            'Product presentation for MS, SS and AS seamless pipes',
            'Company profile and credibility pages',
            'B2B enquiry contact routes',
            'A structure ready for specification pages and SEO growth',
          ],
          paragraphs: [
            'We do not publish traffic, ranking or enquiry figures for this project, because those numbers belong to the client\u2019s own records. The deliverable itself is public: anyone can visit routepipeworks.com and judge the work directly.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Can Radhe Studios build a website for our manufacturing or industrial company?',
          a: 'Yes — corporate websites presenting products clearly and supporting buyer verification, as for Route Pipe Works. Share your range for a structure.',
        },
        {
          q: 'How do we start a website project?',
          a: 'Call or WhatsApp +91 8010608195, or email info@radhestudios.com. We then share a written scope and timeline.',
        },
        {
          q: 'What does a corporate website cost?',
          a: 'Pricing is customised to scope: product pages, content, photography and support. You receive a clear written proposal after the first discussion.',
        },
        {
          q: 'Can the website help us get B2B enquiries from search?',
          a: 'Yes — specification pages, industry SEO and clear enquiry routes help buyers find you, with honest timelines, not instant-enquiry promises.',
        },
      ]}
      externalLinks={[
        { label: 'View Live Website — routepipeworks.com', href: 'https://www.routepipeworks.com/', description: 'Customer website created by Radhe Studios for Route Pipe Works, Jalna seamless pipe manufacturer.' },
      ]}
      links={[
        { label: 'Website Development', href: '/services/website-development/' },
        { label: 'SEO Services', href: '/services/seo/' },
        { label: 'Business Marketing', href: '/services/business-marketing/' },
        { label: 'Digital Marketing Agency in Jalna', href: '/digital-marketing-agency-jalna/' },
        { label: 'Website Speed & Core Web Vitals (Blog)', href: '/blog/website-speed-core-web-vitals/' },
        { label: 'All Work', href: '/work/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Route Pipe Works Website',
        url: 'https://routepipeworks.com/',
        creator: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
        about: {
          '@type': 'Organization',
          name: 'Route Pipe Works',
          description: 'Jalna manufacturer of MS, SS and AS seamless pipes',
          url: 'https://routepipeworks.com/',
        },
      }}
      canonical={canonical}
      ctaTitle="Want a corporate website buyers can verify with confidence?"
    />
  )
}
