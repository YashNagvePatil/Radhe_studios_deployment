import SeoPage from '@/app/components/SeoPage'

const canonical = "https://www.radhestudios.com/blog/google-business-profile-checklist/"

export const metadata = {
  title: "Google Business Profile Checklist | Radhe Studios Jalna",
  description: "A practical Google Business Profile checklist for Jalna and Maharashtra businesses: categories, services, photos, reviews, posts, hours and the details that bring calls.",
  alternates: { canonical },
  openGraph: {
    title: "Google Business Profile Checklist | Radhe Studios Jalna",
    description: "A practical Google Business Profile checklist for Jalna and Maharashtra businesses: categories, services, photos, reviews, posts, hours and the details that bring calls.",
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
    title: "Google Business Profile Checklist | Radhe Studios Jalna",
    description: "A practical Google Business Profile checklist for Jalna and Maharashtra businesses: categories, services, photos, reviews, posts, hours and the details that bring calls.",
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "Google Business Profile Checklist for Local Businesses",
  description: "A practical Google Business Profile checklist for Jalna and Maharashtra businesses: categories, services, photos, reviews, posts, hours and the details that bring calls.",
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
      eyebrow={"Local SEO · Checklist"}
      title={"Google Business Profile Checklist for Local Businesses"}
      intro={"Your Google Business Profile is often the first impression a customer gets: the map pin, the photos, the rating, the hours and the call button, all before your website. Yet most profiles we audit in Jalna are half finished, with wrong categories, old phone numbers or no posts for months. This checklist covers every section worth setting up and maintaining, in the order we work through it at Radhe Studios, so your profile earns calls and direction requests instead of quietly losing them to a competitor."}
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: "Google Business Profile Checklist for Local Businesses" }]}
      sections={[
      { heading: "Basics: name, category, address and hours", paragraphs: ["Start with the facts. Use your real business name as it appears on your board, choose the most specific primary category available, and add secondary categories only for services you genuinely offer. Set the pin at your actual entrance, or define a service area if you visit customers instead of receiving them.", "Hours must match reality, including Sunday timings and holiday changes. A customer who travels across Jalna to a closed shop rarely gives a second chance, and repeated wrong hours damage trust in the listing itself."], bullets: ["Real business name, no added keywords or city stuffing", "Primary category first, honest secondary categories after", "Correct pin, address or service area, and updated holiday hours"] },
      { heading: "Contact details and links that actually work", paragraphs: ["Add the phone number that gets answered during business hours, your website link, and appointment or booking links if you use them. Test every link on a phone. If you take orders or enquiries on WhatsApp, make sure the number on the profile matches the WhatsApp number customers should message.", "Keep the same name, address and phone number on your website and other listings such as Justdial or IndiaMART. Consistency across the web helps Google trust that all these listings describe one real business."], bullets: ["One answered phone number, tested from another mobile", "Website and booking links checked and working", "Identical name, address and phone across all listings"] },
      { heading: "Services, products and description", paragraphs: ["List your services individually rather than hiding everything inside one vague line. A salon, clinic, coaching class or repair shop should name each main service so the profile can match specific searches. Add products with clear photos and honest price guidance where you are comfortable sharing it.", "Write the business description for a first-time customer: what you do, who it is for, which areas you serve, and what makes the experience easy. Mention Jalna naturally, and CSN or other Marathwada areas only if you truly serve them. Avoid repeating keywords or making claims you cannot support."], bullets: ["Each main service listed separately, in customer language", "Products with real photos and honest descriptions", "Description written for customers, not for keyword stuffing"] },
      { heading: "Photos that help customers decide", paragraphs: ["Photos do heavy lifting on a profile. Add a clear shop-front photo so people recognise the place, interior shots, your team at work, and close-ups of products or completed jobs. Real, well-lit phone photos beat polished stock images that look nothing like your business.", "Refresh photos as stock, interiors and seasons change, especially before festivals when searches rise. Remove or replace outdated images, and check the photos customers upload; if something misleading appears, you can report it through Google."], bullets: ["Shop front, interior, team and product photos, all real", "New photos added regularly, not once and forgotten", "Logo and cover photo set and looking sharp on mobile"] },
      { heading: "Reviews, questions and weekly posts", paragraphs: ["Build a simple review routine: ask real customers after good service, share the review link or QR code, and reply to every review personally and promptly. Never buy reviews or offer rewards for five stars; it violates Google policy and risks the profile.", "Check the questions and answers section and answer common questions yourself before strangers do. Publish posts for offers, new stock, festive hours and useful updates, ideally weekly, so the profile always looks open and active."] },
      { heading: "Common mistakes and monthly maintenance", paragraphs: ["The common failures are duplicates, wrong categories, keyword-stuffed names, unanswered reviews and profiles nobody has opened in a year. Google also edits profiles based on user suggestions, so details can change without you noticing. A short monthly check catches these changes early.", "Radhe Studios manages this upkeep for businesses in Jalna first, then CSN, Marathwada and wider Maharashtra: profile setup, categories, photos, posts, review replies and alignment with the website. If your profile has never had a proper audit, call +91 8010608195 and we will walk through this checklist on your listing."], bullets: ["Search your own business monthly and view the profile as a customer", "Watch for Google suggested edits to hours, phone or address", "Remove duplicate listings instead of leaving them to split reviews"] },
      ]}
      faqs={[
      { q: "How often should I update my Google Business Profile?", a: "Check it at least monthly, post a couple of times a month or weekly in season, add fresh photos regularly, and update hours immediately for holidays or timing changes." },
      { q: "What is the most important field on the profile?", a: "The primary category, because it decides which searches you are eligible to appear for. After that, accurate hours, a working phone number, reviews and photos drive most calls." },
      { q: "Can Radhe Studios manage our profile for us?", a: "Yes. We handle setup, categories, services, photos, posts and review replies for businesses starting in Jalna and across Marathwada, and align the profile with your website. Call +91 8010608195 to start with an audit." },
      ]}
      links={[{ label: "SEO Services", href: "/services/seo/" }, { label: "Business Marketing", href: "/services/business-marketing/" }, { label: "Digital Marketing Agency in Jalna", href: "/digital-marketing-agency-jalna/" }, { label: "How to Rank on Google Maps in Jalna", href: "/blog/how-to-rank-on-google-maps-jalna/" }, { label: "Our Work", href: "/work/" }, { label: "Contact Us", href: "/contact/" }]}
      schema={schema}
      canonical={canonical}
      ctaTitle={"Want this checklist applied to your Google profile?"}
    />
  )
}
