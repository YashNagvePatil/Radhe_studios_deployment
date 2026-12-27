import SeoPage from '@/app/components/SeoPage'

export const metadata = {
  "title": "Digital Marketing Agency in Nashik",
  "description": "Radhe Studios serves Nashik brands with Instagram reels, SEO, Google Ads, websites and branding — remote management plus shoot visits. Call +91 8010608195.",
  "alternates": {
    "canonical": "https://www.radhestudios.com/digital-marketing-agency-nashik/"
  },
  "openGraph": {
    "title": "Digital Marketing Agency in Nashik",
    "description": "Radhe Studios serves Nashik brands with Instagram reels, SEO, Google Ads, websites and branding — remote management plus shoot visits. Call +91 8010608195.",
    "url": "https://www.radhestudios.com/digital-marketing-agency-nashik/",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Digital Marketing Agency in Nashik",
    "description": "Radhe Studios serves Nashik brands with Instagram reels, SEO, Google Ads, websites and branding — remote management plus shoot visits. Call +91 8010608195."
  }
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Nashik · North Maharashtra"}
      title={"Digital Marketing Agency in Nashik"}
      intro={"Nashik mixes wine country and grape exports with onion and agri trade, a growing industrial base, education institutes and pilgrim tourism around Trimbakeshwar and the Godavari ghats. That mix means very different customers — tourists booking weekends, farmers buying inputs, students choosing colleges, families shopping locally. Radhe Studios serves Nashik businesses remotely from Jalna, travelling in for planned shoot days, and builds content and campaigns for each audience separately."}
      breadcrumbs={[
      {
            "label": "Home",
            "href": "/"
      },
      {
            "label": "Digital Marketing Agency in Nashik"
      }
]}
      stats={[
      {
            "value": "Jalna",
            "label": "Our home office at Shakun Plaza, Maharashtra"
      },
      {
            "value": "One team",
            "label": "Strategy, shoots, editing, ads and design in-house"
      },
      {
            "value": "Marathi + English",
            "label": "Content in the language your customers speak"
      },
      {
            "value": "Call / WhatsApp",
            "label": "+91 8010608195 for a discovery conversation"
      }
]}
      sections={[
      {
            "heading": "Services for Nashik Businesses",
            "paragraphs": [
                  "A connected system of content, search and advertising, tuned to Nashik's seasons — grape and harvest cycles, tourist weekends, admissions and festivals."
            ],
            "bullets": [
                  "Social media and reels: property, vineyard, store and campus shoots edited into monthly content",
                  "SEO and Google Business Profile: listings and location pages for local and visitor searches",
                  "Google and Meta ads: booking, admission and offer campaigns with clear enquiry tracking",
                  "Websites and e-commerce: fast sites and stores for bookings, orders and enquiries",
                  "Branding and packaging: labels, identity and print that stand out on shelf and screen",
                  "Influencer collaborations through Radhe Talent for launches, stays and seasonal promotions"
            ]
      },
      {
            "heading": "Who We Work With in Nashik",
            "paragraphs": [
                  "Hotels, resorts and wineries courting weekend travellers, agri-input, seed and export-linked businesses, coaching classes and colleges, hospitals and clinics, jewellery and fashion retailers, and restaurants. Visitor businesses get experience-led reels; trade businesses get credibility content for buyers and distributors."
            ]
      },
      {
            "heading": "Why Radhe Studios",
            "paragraphs": [
                  "You get a full in-house team — strategy, shoot crew, editors, designers and ad managers — with Marathi-first understanding of Maharashtra customers and reporting you can actually read. We are transparent that our office is in Jalna: daily work is remote, shoots are planned visits, and approvals and monthly reviews keep you in control."
            ]
      },
      {
            "heading": "How We Work, and Serving Nashik From Jalna",
            "paragraphs": [
                  "Discovery call, written plan, scheduled shoot days in Nashik to capture weeks of material, then publishing, campaign management and monthly measurement. This rhythm keeps quality high without the cost of a metro office. Call +91 8010608195 or browse our WhatsApp catalogue to start the conversation."
            ]
      }
]}
      faqs={[
      {
            "q": "Do you have an office in Nashik?",
            "a": "No — our office is in Jalna, and we serve Nashik clients remotely with planned travel for shoots, launches and events. Most clients find this gives them a full team at sensible cost."
      },
      {
            "q": "Can you shoot at our resort, winery or store?",
            "a": "Yes. We plan Nashik shoot days and capture experience, product and team content for several weeks of reels and posts in one visit."
      },
      {
            "q": "What will a monthly engagement cost?",
            "a": "It depends on services and content volume. After a discovery call we share a customised proposal with exact deliverables for your approval — no forced packages."
      },
      {
            "q": "How soon do results show?",
            "a": "Content quality and profile strength improve within weeks; bookings and enquiry growth build over months of consistent publishing, search work and targeted ads, reviewed with you monthly."
      }
]}
      links={[
      {
            "label": "Our Services",
            "href": "/services/"
      },
      {
            "label": "Content Creation",
            "href": "/services/content-creation/"
      },
      {
            "label": "Influencer Marketing",
            "href": "/services/influencer-marketing/"
      },
      {
            "label": "Our Work",
            "href": "/work/"
      },
      {
            "label": "Instagram Reels for Local Business",
            "href": "/blog/instagram-reels-for-local-business/"
      },
      {
            "label": "Digital Marketing in Pune",
            "href": "/digital-marketing-agency-pune/"
      },
      {
            "label": "Contact Us",
            "href": "/contact/"
      }
]}
      schema={{
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Radhe Studios",
      "description": "Radhe Studios serves Nashik brands with Instagram reels, SEO, Google Ads, websites and branding — remote management plus shoot visits. Call +91 8010608195.",
      "url": "https://www.radhestudios.com/digital-marketing-agency-nashik/",
      "telephone": "+91 8010608195",
      "email": "info@radhestudios.com",
      "address": {
            "@type": "PostalAddress",
            "streetAddress": "Shop No. 1, Shakun Plaza, near Domino's",
            "addressLocality": "Jalna",
            "addressRegion": "Maharashtra",
            "postalCode": "431203",
            "addressCountry": "IN"
      },
      "areaServed": {
            "@type": "City",
            "name": "Nashik"
      },
      "sameAs": [
            "https://www.instagram.com/radhe_studios/"
      ]
}}
      canonical={"https://www.radhestudios.com/digital-marketing-agency-nashik/"}
      ctaTitle={"Bring Nashik customers to your door with Radhe Studios."}
    />
  )
}
