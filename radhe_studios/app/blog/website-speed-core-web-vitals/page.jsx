import SeoPage from '@/app/components/SeoPage'

const canonical = "https://www.radhestudios.com/blog/website-speed-core-web-vitals/"

export const metadata = {
  title: "Website Speed and Core Web Vitals Guide | Radhe Studios",
  description: "What LCP, CLS and INP mean for your business website, and practical fixes for images, caching, hosting and code, explained in plain language by Radhe Studios, Jalna.",
  alternates: { canonical },
  openGraph: {
    title: "Website Speed and Core Web Vitals Guide | Radhe Studios",
    description: "What LCP, CLS and INP mean for your business website, and practical fixes for images, caching, hosting and code, explained in plain language by Radhe Studios, Jalna.",
    url: canonical,
    siteName: 'Radhe Studios',
    locale: 'en_IN',
    type: 'article',
    publishedTime: '2026-12-27',
    modifiedTime: '2026-12-27',
    authors: ['Radhe Studios'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Website Speed and Core Web Vitals Guide | Radhe Studios",
    description: "What LCP, CLS and INP mean for your business website, and practical fixes for images, caching, hosting and code, explained in plain language by Radhe Studios, Jalna.",
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "Website Speed and Core Web Vitals, Explained Simply",
  description: "What LCP, CLS and INP mean for your business website, and practical fixes for images, caching, hosting and code, explained in plain language by Radhe Studios, Jalna.",
  inLanguage: 'en-IN',
  datePublished: '2026-12-27',
  dateModified: '2026-12-27',
  author: { '@type': 'Organization', name: 'Radhe Studios', url: 'https://www.radhestudios.com/' },
  publisher: {
    '@type': 'Organization',
    name: 'Radhe Studios',
    logo: { '@type': 'ImageObject', url: 'https://www.radhestudios.com/white-line-tranasperent.webp' },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Websites · Performance"}
      title={"Website Speed and Core Web Vitals, Explained Simply"}
      intro={"A slow website loses customers twice: Google ranks it lower, and the people who do arrive leave before the page finishes loading, especially on mobile data outside the big cities. Core Web Vitals are Google measures of how fast and stable a page feels to a real visitor. This guide explains the three measures in plain language and the practical fixes that matter most, in the order we apply them at Radhe Studios for businesses in Jalna, CSN and across Maharashtra."}
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: "Website Speed and Core Web Vitals, Explained Simply" }]}
      sections={[
      { heading: "The three measures: LCP, CLS and INP", paragraphs: ["LCP, Largest Contentful Paint, measures how quickly the main content of the page appears, usually the big heading or banner image. Google considers an LCP of about 2.5 seconds or faster good. CLS, Cumulative Layout Shift, measures how much the page jumps around while loading; a score of 0.1 or lower is good. INP, Interaction to Next Paint, measures how quickly the page responds when someone taps a button or menu; around 200 milliseconds or faster is good.", "You do not need perfect scores, but a page that fails all three is telling both Google and your customers that it is hard to use. Test your key pages with Google PageSpeed Insights and look at the mobile results first, because that is how most local customers will see you."] },
      { heading: "Images are usually the biggest problem", paragraphs: ["Oversized images are the most common reason local business websites load slowly. A photo straight from a phone or camera can be several megabytes, yet it displays in a small box on a phone screen. Resize images to the size they actually display at, compress them, and use modern formats such as WebP where your platform supports it.", "Give images width and height in the code so the browser reserves space and the layout does not jump, which protects your CLS score. Load below-the-fold images lazily, but never lazy-load the main banner image, because that delays the very content LCP measures."], bullets: ["Resize and compress every image before uploading", "Set image dimensions in code to prevent layout shift", "Lazy-load lower images, keep the main banner loading eagerly"] },
      { heading: "Caching, hosting and delivery", paragraphs: ["Caching means storing ready-made copies of your pages and files so repeat visits and common requests load quickly instead of rebuilding everything each time. Browser caching for images, styles and scripts, plus server or CDN caching for pages, removes a large share of waiting. A content delivery network also serves files from a location closer to the visitor, which helps across Maharashtra."], bullets: ["Enable browser and page caching with sensible expiry times", "Use a CDN so files travel a shorter distance to visitors", "Check server response time before blaming the design"] },
      { heading: "Code, fonts and third-party scripts", paragraphs: ["Every plugin, widget, chat bubble, slider and tracking script adds weight and can delay interaction. Audit what is actually used: remove unused plugins, load videos as click-to-play embeds instead of autoplaying players, and defer scripts that are not needed for the first screen. This directly improves INP, because the browser has less work competing with the visitor tap.", "Fonts deserve the same discipline. Load only the weights you use, use font-display swap so text appears quickly, and prefer a single clean font family. A page that shows readable text fast feels fast, even while decorative elements finish loading."], bullets: ["Remove unused plugins, sliders and widgets", "Defer non-critical scripts; embed videos on click", "Limit font families and weights; swap text in early"] },
      { heading: "Common mistakes that keep sites slow", paragraphs: ["The usual culprits: uploading full-size camera photos, installing a plugin for every small feature, autoplaying background videos on mobile, and testing speed only on office Wi-Fi with a desktop. Your customers in Jalna, CSN and smaller Marathwada towns are often on mid-range phones and mobile data, so test like they browse.", "Another mistake is chasing a perfect score while ignoring the basics of enquiry flow. A fast page with no clear call button still fails the business. Speed work should protect the path to calling, messaging or visiting, not replace it."] },
      { heading: "How Radhe Studios approaches speed work", paragraphs: ["Radhe Studios builds and maintains websites for businesses starting in Jalna and across Marathwada, with performance treated as part of the design, not an afterthought: right-sized images, clean code, caching, and layouts that do not jump. For existing sites we start with a PageSpeed audit of your money pages, fix the largest causes first, and re-test on mobile.", "If your website feels slow on your own phone, it is costing you enquiries. Call +91 8010608195 and we will check what is slowing it down and what is worth fixing first."] },
      ]}
      faqs={[
      { q: "What is a good PageSpeed score for a business website?", a: "Treat the score as a guide, not a goal. Passing the Core Web Vitals thresholds for LCP, CLS and INP on mobile, with pages that feel quick on real phones, matters more than chasing 100." },
      { q: "Will a faster website definitely rank higher on Google?", a: "Speed is one ranking factor among many, alongside relevance, content and local signals. A faster site will not fix weak content, but a slow site can hold back an otherwise good page and loses visitors directly." },
      { q: "What should we fix first on a slow website?", a: "Usually images, then caching and hosting, then heavy scripts and plugins. Start with the homepage and your main service or product pages, because those carry the enquiries." },
      ]}
      links={[{ label: "Website Development", href: "/services/website-development/" }, { label: "SEO Services", href: "/services/seo/" }, { label: "Digital Marketing Agency in Jalna", href: "/digital-marketing-agency-jalna/" }, { label: "SEO vs Google Ads for Local Businesses", href: "/blog/seo-vs-google-ads-local-business/" }, { label: "Our Work", href: "/work/" }, { label: "Contact Us", href: "/contact/" }]}
      schema={schema}
      canonical={canonical}
      ctaTitle={"Is your website slow on mobile? Let us check it properly."}
    />
  )
}
