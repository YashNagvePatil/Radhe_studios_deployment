import SeoPage from '@/app/components/SeoPage'

export const metadata = {
  "title": "Digital Marketing Agency in Latur",
  "description": "Digital marketing in Latur by Radhe Studios: Instagram reels, SEO, Google and Meta ads, websites, branding and political media. Call +91 8010608195 to start.",
  "alternates": {
    "canonical": "https://www.radhestudios.com/digital-marketing-agency-latur/"
  },
  "openGraph": {
    "title": "Digital Marketing Agency in Latur",
    "description": "Digital marketing in Latur by Radhe Studios: Instagram reels, SEO, Google and Meta ads, websites, branding and political media. Call +91 8010608195 to start.",
    "url": "https://www.radhestudios.com/digital-marketing-agency-latur/",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Digital Marketing Agency in Latur",
    "description": "Digital marketing in Latur by Radhe Studios: Instagram reels, SEO, Google and Meta ads, websites, branding and political media. Call +91 8010608195 to start."
  }
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Latur · Marathwada"}
      title={"Digital Marketing Agency in Latur"}
      intro={"Latur is known across Maharashtra for its education culture and coaching ecosystem, alongside strong retail, healthcare and agri-trade serving the surrounding districts. Students and parents research institutes online, patients check clinic reviews, and shoppers compare stores on Instagram. Radhe Studios helps Latur brands win that research moment, managed from Jalna with regular shoot visits to Latur."}
      breadcrumbs={[
      {
            "label": "Home",
            "href": "/"
      },
      {
            "label": "Digital Marketing Agency in Latur"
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
            "heading": "Services for Latur Businesses",
            "paragraphs": [
                  "Content, search and ads planned together around your peak seasons — admissions, festivals, wedding shopping and harvest-time purchases — rather than random posting."
            ],
            "bullets": [
                  "Social media and reels: campus and in-store shoots, student and customer stories, Marathi captions",
                  "SEO and Google Business Profile: listings, photos, posts and reviews managed for local searches",
                  "Google and Meta ads: admission and offer campaigns targeted to Latur and nearby talukas",
                  "Websites and landing pages: fast pages built to convert enquiries for batches, bookings and orders",
                  "Branding: identity, brochures and campaign design with a consistent look",
                  "Political media: daily reels and visit coverage for leaders and representatives"
            ]
      },
      {
            "heading": "Who We Work With in Latur",
            "paragraphs": [
                  "Coaching classes, schools and colleges, hospitals and clinics, jewellery, fashion and electronics retailers, agri-input and seed companies, hotels and restaurants, and political profiles. Education clients get admission-cycle planning; retail clients get festive and wedding-season campaigns; healthcare clients get trust-first content."
            ]
      },
      {
            "heading": "Why Radhe Studios",
            "paragraphs": [
                  "We are based in Marathwada and work in your customers' language and calendar — admission cycles, festive retail, wedding season and harvest purchases all shape the plan. One in-house team handles strategy, shoots, editing, ads and reporting, you approve content before it goes live, and we report enquiries and reach plainly each month, without guaranteed-result claims or outsourced posting."
            ]
      },
      {
            "heading": "How We Work, and Serving Latur From Jalna",
            "paragraphs": [
                  "Discovery, a written plan, shoot days in Latur to bank weeks of content, then scheduled publishing, campaign optimisation and monthly review. Our office is in Jalna; daily execution is remote and our crew travels for shoots and events. Start via +91 8010608195 or our WhatsApp catalogue."
            ]
      }
]}
      faqs={[
      {
            "q": "Can you help our coaching institute during admission season?",
            "a": "Yes. We plan result announcements, faculty and student reels, Google presence and targeted ads around your admission calendar, with enquiries directed to calls and WhatsApp."
      },
      {
            "q": "Do you visit Latur for shoots?",
            "a": "Yes, we schedule shoot days in Latur and capture several weeks of content in one visit. Editing, posting, ads and SEO are handled daily from our Jalna office."
      },
      {
            "q": "How is pricing structured?",
            "a": "Around your scope — services, content volume and campaign management. You receive a customised proposal with clear deliverables after a discovery call, before committing to anything."
      },
      {
            "q": "When will we see improvement?",
            "a": "Profiles and content look stronger within the first weeks; enquiry growth generally builds over a few months of consistent work. We review progress with you monthly and refine the plan."
      }
]}
      links={[
      {
            "label": "Our Services",
            "href": "/services/"
      },
      {
            "label": "Social Media Marketing",
            "href": "/services/social-media-marketing/"
      },
      {
            "label": "Website Development",
            "href": "/services/website-development/"
      },
      {
            "label": "Our Work",
            "href": "/work/"
      },
      {
            "label": "SEO vs Google Ads for Local Business",
            "href": "/blog/seo-vs-google-ads-local-business/"
      },
      {
            "label": "Digital Marketing in Beed",
            "href": "/digital-marketing-agency-beed/"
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
      "description": "Digital marketing in Latur by Radhe Studios: Instagram reels, SEO, Google and Meta ads, websites, branding and political media. Call +91 8010608195 to start.",
      "url": "https://www.radhestudios.com/digital-marketing-agency-latur/",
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
            "name": "Latur"
      },
      "sameAs": [
            "https://www.instagram.com/radhe_studios/"
      ]
}}
      canonical={"https://www.radhestudios.com/digital-marketing-agency-latur/"}
      ctaTitle={"Grow admissions, footfall and enquiries in Latur."}
    />
  )
}
