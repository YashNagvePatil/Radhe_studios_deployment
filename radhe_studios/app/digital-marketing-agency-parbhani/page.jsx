import SeoPage from '@/app/components/SeoPage'

export const metadata = {
  "title": "Digital Marketing Agency in Parbhani",
  "description": "Digital marketing for Parbhani: Instagram reels, SEO, Google and Meta ads, websites and branding by Radhe Studios, serving from Jalna. Call +91 8010608195.",
  "alternates": {
    "canonical": "https://www.radhestudios.com/digital-marketing-agency-parbhani/"
  },
  "openGraph": {
    "title": "Digital Marketing Agency in Parbhani",
    "description": "Digital marketing for Parbhani: Instagram reels, SEO, Google and Meta ads, websites and branding by Radhe Studios, serving from Jalna. Call +91 8010608195.",
    "url": "https://www.radhestudios.com/digital-marketing-agency-parbhani/",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Digital Marketing Agency in Parbhani",
    "description": "Digital marketing for Parbhani: Instagram reels, SEO, Google and Meta ads, websites and branding by Radhe Studios, serving from Jalna. Call +91 8010608195."
  }
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Parbhani · Marathwada"}
      title={"Digital Marketing Agency in Parbhani"}
      intro={"Parbhani is an agriculture and education town at heart — a farming district, a university city, and a retail centre for the villages around it. Customers here increasingly discover shops, coaching classes and clinics on their phones before they travel in. Radhe Studios helps Parbhani businesses be that first, trusted result, with content and campaigns managed from Jalna and shoot visits planned around your calendar."}
      breadcrumbs={[
      {
            "label": "Home",
            "href": "/"
      },
      {
            "label": "Digital Marketing Agency in Parbhani"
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
            "heading": "Services for Parbhani Businesses",
            "paragraphs": [
                  "One team for the full journey: content that builds familiarity, search presence that captures intent, and advertising that prompts the call or visit."
            ],
            "bullets": [
                  "Social media and reels: planned shoots, Marathi captions and a monthly posting calendar",
                  "SEO and Google Business Profile: listings, categories, photos and reviews kept accurate and active",
                  "Google and Meta ads: targeted campaigns for admissions, seasonal offers and appointments",
                  "Websites and online stores: quick to load, easy to enquire from, built for mobile users",
                  "Branding: identity, packaging and shop design consistent online and offline",
                  "Political and public-figure media: daily reels and visit documentation"
            ]
      },
      {
            "heading": "Who We Work With in Parbhani",
            "paragraphs": [
                  "Coaching classes and educational institutes, hospitals and clinics, jewellery, fashion and agri-input retailers, seed and farm-service businesses, hotels and eateries, and political leaders who need dependable daily coverage. Plans differ by category — admission season, sowing season and festive retail each need their own timing."
            ]
      },
      {
            "heading": "Why Radhe Studios",
            "paragraphs": [
                  "We work across Marathwada and understand how Parbhani's customers decide: family trust, community reputation and now a quick check on Instagram and Google. We combine that understanding with an in-house shoot, editing and design team, transparent approvals and monthly reporting — without promising results no honest agency can guarantee."
            ]
      },
      {
            "heading": "How We Work, and Serving Parbhani From Jalna",
            "paragraphs": [
                  "Discovery call, written plan for your approval, a content shoot in Parbhani, then scheduled publishing, campaign management and a monthly review of enquiries and reach. Our office is in Jalna; we travel to Parbhani for shoots and events and run everything else remotely. Call +91 8010608195 or see our WhatsApp catalogue to begin."
            ]
      }
]}
      faqs={[
      {
            "q": "Do you travel to Parbhani for content shoots?",
            "a": "Yes. We schedule shoot days in Parbhani to capture weeks of reels and photos at your premises, then edit, caption and publish from Jalna on a fixed calendar."
      },
      {
            "q": "We are a coaching class — can you help with admissions?",
            "a": "Yes. We plan admission-season content, student and faculty reels, Google presence and targeted ads around your batch schedule, with enquiries routed to call and WhatsApp."
      },
      {
            "q": "How is pricing decided?",
            "a": "By scope: services chosen, content volume and ad management needs. We share a customised proposal after a discovery call, with deliverables listed clearly before you commit."
      },
      {
            "q": "How long before marketing shows effect?",
            "a": "Visibility improves within weeks of consistent posting and profile work; enquiry growth typically builds over a few months. We review numbers with you monthly and adjust the plan accordingly."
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
            "label": "SEO Services",
            "href": "/services/seo/"
      },
      {
            "label": "Our Work",
            "href": "/work/"
      },
      {
            "label": "Google Business Profile Checklist",
            "href": "/blog/google-business-profile-checklist/"
      },
      {
            "label": "Digital Marketing in Nanded",
            "href": "/digital-marketing-agency-nanded/"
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
      "description": "Digital marketing for Parbhani: Instagram reels, SEO, Google and Meta ads, websites and branding by Radhe Studios, serving from Jalna. Call +91 8010608195.",
      "url": "https://www.radhestudios.com/digital-marketing-agency-parbhani/",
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
            "name": "Parbhani"
      },
      "sameAs": [
            "https://www.instagram.com/radhe_studios/"
      ]
}}
      canonical={"https://www.radhestudios.com/digital-marketing-agency-parbhani/"}
      ctaTitle={"Grow your Parbhani business with Radhe Studios."}
    />
  )
}
