import SeoPage from '@/app/components/SeoPage'

export const metadata = {
  "title": "Digital Marketing Agency in Mumbai",
  "description": "Radhe Studios serves Mumbai brands remotely: Instagram reels, SEO, Google and Meta ads, websites, branding and creator campaigns. Call +91 8010608195.",
  "alternates": {
    "canonical": "https://www.radhestudios.com/digital-marketing-agency-mumbai/"
  },
  "openGraph": {
    "title": "Digital Marketing Agency in Mumbai",
    "description": "Radhe Studios serves Mumbai brands remotely: Instagram reels, SEO, Google and Meta ads, websites, branding and creator campaigns. Call +91 8010608195.",
    "url": "https://www.radhestudios.com/digital-marketing-agency-mumbai/",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Digital Marketing Agency in Mumbai",
    "description": "Radhe Studios serves Mumbai brands remotely: Instagram reels, SEO, Google and Meta ads, websites, branding and creator campaigns. Call +91 8010608195."
  }
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Mumbai · Maharashtra"}
      title={"Digital Marketing Agency in Mumbai"}
      intro={"Mumbai is India's finance and media capital, with retail, hospitality, healthcare and D2C brands competing in the most crowded feeds in the country. Standing out here takes consistent, well-produced content and disciplined advertising — not occasional posts. Radhe Studios serves Mumbai clients remotely from Jalna, travelling in for planned shoots and events, and offers a full in-house team with Maharashtra-rooted audience understanding."}
      breadcrumbs={[
      {
            "label": "Home",
            "href": "/"
      },
      {
            "label": "Digital Marketing Agency in Mumbai"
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
            "heading": "Services for Mumbai Businesses",
            "paragraphs": [
                  "One team across content, search and paid media, so campaigns reinforce each other instead of running in silos."
            ],
            "bullets": [
                  "Social media and reels: store, clinic, office and product shoots edited into monthly content calendars",
                  "SEO and Google Business Profile: location and service pages plus listings for neighbourhood searches",
                  "Google and Meta ads: lead and sales campaigns targeted by area, interest and intent",
                  "Websites and e-commerce: fast stores and sites built for enquiries and orders on mobile",
                  "Branding and design: identity, packaging and campaign creative that holds up in a metro market",
                  "Influencer and creator campaigns through Radhe Talent for launches and seasonal pushes"
            ]
      },
      {
            "heading": "Who We Work With in Mumbai",
            "paragraphs": [
                  "Retail and D2C brands, clinics and wellness businesses, cafes and restaurants, real-estate and finance service providers, coaching and ed-tech brands, and creators or public figures who need dependable content systems. Plans are shaped to your funnel — footfall, bookings, leads or online sales."
            ]
      },
      {
            "heading": "Why Radhe Studios",
            "paragraphs": [
                  "Metro-quality production and campaign management without metro overheads, from a team that understands Maharashtra's customers in Marathi, Hindi and English. We are upfront that our office is in Jalna: daily execution and reporting are remote, and our crew travels to Mumbai for scheduled shoot days. Approvals stay with you, and reporting stays honest — no guaranteed-result claims."
            ]
      },
      {
            "heading": "How We Work, and Serving Mumbai From Jalna",
            "paragraphs": [
                  "Discovery call and audit of current presence, a written plan for approval, Mumbai shoot days to bank weeks of content, then publishing, ad optimisation and monthly measurement. To start, call +91 8010608195 or explore our WhatsApp catalogue and tell us your goal."
            ]
      }
]}
      faqs={[
      {
            "q": "Do you have an office in Mumbai?",
            "a": "No — our office is in Jalna, and Mumbai clients are served remotely with planned travel for shoots and events. You get a full team, fixed reporting rhythm and lower overheads than a metro agency."
      },
      {
            "q": "Can your team shoot in Mumbai?",
            "a": "Yes. We schedule Mumbai shoot days and capture several weeks of reels, product and brand content in one visit, then edit and publish from Jalna."
      },
      {
            "q": "What does it cost to work with you?",
            "a": "Pricing follows scope — services, content volume and ad management. After a discovery call we send a customised proposal with exact deliverables for your approval."
      },
      {
            "q": "How soon will campaigns show impact?",
            "a": "Content and profile improvements land within weeks; lead and sales growth build over months of consistent work. We review performance monthly and adjust targeting and creative accordingly."
      }
]}
      links={[
      {
            "label": "Our Services",
            "href": "/services/"
      },
      {
            "label": "Influencer Marketing",
            "href": "/services/influencer-marketing/"
      },
      {
            "label": "Social Media Marketing",
            "href": "/services/social-media-marketing/"
      },
      {
            "label": "Our Work",
            "href": "/work/"
      },
      {
            "label": "Branding for Jewellery and Fashion Stores",
            "href": "/blog/branding-for-jewellery-fashion-stores/"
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
      "description": "Radhe Studios serves Mumbai brands remotely: Instagram reels, SEO, Google and Meta ads, websites, branding and creator campaigns. Call +91 8010608195.",
      "url": "https://www.radhestudios.com/digital-marketing-agency-mumbai/",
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
            "name": "Mumbai"
      },
      "sameAs": [
            "https://www.instagram.com/radhe_studios/"
      ]
}}
      canonical={"https://www.radhestudios.com/digital-marketing-agency-mumbai/"}
      ctaTitle={"Make your Mumbai brand impossible to scroll past."}
    />
  )
}
