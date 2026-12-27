import SeoPage from '@/app/components/SeoPage'

export const metadata = {
  "title": "Digital Marketing Agency in Pune",
  "description": "Digital marketing for Pune startups, institutes and brands: reels, SEO, Google and Meta ads, websites and branding by Radhe Studios. Call +91 8010608195.",
  "alternates": {
    "canonical": "https://www.radhestudios.com/digital-marketing-agency-pune/"
  },
  "openGraph": {
    "title": "Digital Marketing Agency in Pune",
    "description": "Digital marketing for Pune startups, institutes and brands: reels, SEO, Google and Meta ads, websites and branding by Radhe Studios. Call +91 8010608195.",
    "url": "https://www.radhestudios.com/digital-marketing-agency-pune/",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Digital Marketing Agency in Pune",
    "description": "Digital marketing for Pune startups, institutes and brands: reels, SEO, Google and Meta ads, websites and branding by Radhe Studios. Call +91 8010608195."
  }
}

export default function Page() {
  return (
    <SeoPage
      eyebrow={"Pune · Western Maharashtra"}
      title={"Digital Marketing Agency in Pune"}
      intro={"Pune runs on IT and startups, a huge student population, manufacturing on its industrial fringes, and a real-estate market that never sits still. Customers here are spoilt for choice and compare everything online — reviews, reels, websites, response speed. Radhe Studios serves Pune brands remotely from Jalna, travelling in for shoots and launches, and brings a Marathi-rooted team that can speak to both Pune's young professionals and its family businesses."}
      breadcrumbs={[
      {
            "label": "Home",
            "href": "/"
      },
      {
            "label": "Digital Marketing Agency in Pune"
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
            "heading": "Services for Pune Businesses",
            "paragraphs": [
                  "Content, search and paid campaigns planned as one funnel: discover, evaluate, enquire — with each step measured."
            ],
            "bullets": [
                  "Social media and reels: office, campus, site and store shoots turned into a month of content",
                  "SEO and Google Business Profile: service and location pages plus listings for Pune searches",
                  "Google and Meta ads: lead campaigns for admissions, site visits, bookings and product enquiries",
                  "Websites and landing pages: fast, conversion-focused pages with WhatsApp and call actions",
                  "Branding: identity, pitch and campaign design for startups and established brands alike",
                  "Influencer and creator campaigns through Radhe Talent for launches and promotions"
            ]
      },
      {
            "heading": "Who We Work With in Pune",
            "paragraphs": [
                  "Startups and IT services firms building credibility, coaching classes, colleges and ed-tech brands chasing admissions, real-estate developers and brokers, clinics and hospitals, cafes, restaurants and retail brands, and D2C labels selling beyond the city. Each gets a plan matched to its sales cycle, not a generic package."
            ]
      },
      {
            "heading": "Why Radhe Studios",
            "paragraphs": [
                  "A complete in-house team without metro agency overheads, honest reporting, and approvals before anything publishes. We are clear that our base is Jalna: strategy, editing, ads and SEO run remotely with weekly updates, and our crew travels to Pune for planned shoot days and events. We do not promise guaranteed rankings — we show you the work and the numbers."
            ]
      },
      {
            "heading": "How We Work, and Serving Pune From Jalna",
            "paragraphs": [
                  "Discovery and competitor review, a written plan for approval, shoot days in Pune, then scheduled publishing, campaign optimisation and monthly measurement against enquiry goals. Start with a call to +91 8010608195 or our WhatsApp catalogue, and we will map the first month together."
            ]
      }
]}
      faqs={[
      {
            "q": "Do you have a Pune office?",
            "a": "Our office is in Jalna; Pune clients are served remotely for daily content, ads and SEO, with our crew travelling in for shoots, launches and events. Communication and reporting run on a fixed weekly rhythm."
      },
      {
            "q": "Can you handle both Marathi and English content?",
            "a": "Yes. Many Pune brands need English for professionals and Marathi for local families — we plan captions, scripts and ads in the mix your audience actually responds to."
      },
      {
            "q": "How is pricing decided?",
            "a": "By scope: services, content volume and campaign management. After a discovery call you receive a customised proposal with clear deliverables, and nothing starts without your approval."
      },
      {
            "q": "How fast can we launch?",
            "a": "Planning and first content typically begin within days of approval. Lead and visibility growth then build over the following months, reviewed against agreed goals each month."
      }
]}
      links={[
      {
            "label": "Our Services",
            "href": "/services/"
      },
      {
            "label": "Google Ads",
            "href": "/services/google-ads/"
      },
      {
            "label": "Branding",
            "href": "/services/branding/"
      },
      {
            "label": "Our Work",
            "href": "/work/"
      },
      {
            "label": "Website Speed and Core Web Vitals",
            "href": "/blog/website-speed-core-web-vitals/"
      },
      {
            "label": "Digital Marketing in Mumbai",
            "href": "/digital-marketing-agency-mumbai/"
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
      "description": "Digital marketing for Pune startups, institutes and brands: reels, SEO, Google and Meta ads, websites and branding by Radhe Studios. Call +91 8010608195.",
      "url": "https://www.radhestudios.com/digital-marketing-agency-pune/",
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
            "name": "Pune"
      },
      "sameAs": [
            "https://www.instagram.com/radhe_studios/"
      ]
}}
      canonical={"https://www.radhestudios.com/digital-marketing-agency-pune/"}
      ctaTitle={"Stand out in Pune with content and campaigns that convert."}
    />
  )
}
