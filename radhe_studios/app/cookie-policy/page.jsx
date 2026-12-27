import SeoPage from '@/app/components/SeoPage'

const canonical = 'https://www.radhestudios.com/cookie-policy/'

export const metadata = {
  title: 'Cookie Policy — Radhe Studios',
  description:
    'Cookie Policy for radhestudios.com: types of cookies we may use, why we use them, and how to control or delete cookies in your browser. Contact info@radhestudios.com.',
  alternates: { canonical },
  openGraph: {
    title: 'Cookie Policy — Radhe Studios',
    description: 'Types of cookies used on radhestudios.com and how you can control them.',
    url: canonical,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Cookie Policy — Radhe Studios',
    description: 'How cookies are used on the Radhe Studios website and how to control them.',
  },
}

export default function Page() {
  return (
    <SeoPage
      eyebrow="Cookie Policy"
      title="Cookie Policy"
      intro="This Cookie Policy explains what cookies are, the types of cookies that may be used on radhestudios.com, why they are used, and how you can control them. Radhe Studios is based at Shop No. 1, Shakun Plaza, near Domino\u2019s, Jalna 431203, Maharashtra. For any question, write to info@radhestudios.com or call +91 8010608195."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cookie Policy' }]}
      sections={[
        {
          heading: 'What Are Cookies?',
          paragraphs: [
            'Cookies are small text files that a website stores on your device when you visit. They help the website remember your preferences, work correctly, and understand how visitors use its pages. Cookies do not run programs and cannot access other files on your device. Similar technologies, such as local storage and tracking pixels, may be used for comparable purposes and are covered by this policy.',
          ],
        },
        {
          heading: 'Types of Cookies We May Use',
          paragraphs: [
            'We keep cookie use on this website limited to what is needed to run the site, understand its usage and measure our marketing. The categories below describe the types that may be set by us or by trusted third-party services we use, such as analytics and advertising platforms.',
          ],
          bullets: [
            'Essential cookies: required for basic website functions, security and page delivery; the site may not work correctly without them',
            'Analytics cookies: help us understand which pages are visited and how visitors move through the site, so we can improve content',
            'Preference cookies: remember choices you make on the site, such as dismissed notices, to improve your experience',
            'Marketing cookies: may be used by advertising platforms to measure campaign performance and show relevant ads on other sites',
          ],
        },
        {
          heading: 'Why We Use Cookies',
          paragraphs: [
            'Cookies help us keep the website secure and functional, learn which services and case studies visitors find useful, fix pages that are not working well, and measure whether our own marketing brings relevant enquiries. Analytics information is generally aggregated and used to improve the website, not to identify individual visitors.',
          ],
        },
        {
          heading: 'Third-Party Cookies',
          paragraphs: [
            'Some cookies may be set by third-party services embedded in or linked from this website, such as Google analytics and advertising tools, Meta platforms, maps, videos or social media links. Those third parties process data under their own privacy and cookie policies, which we encourage you to review. We do not control third-party cookies.',
          ],
        },
        {
          heading: 'How to Control Cookies',
          paragraphs: [
            'You can control and delete cookies through your browser settings. Most browsers let you block all cookies, block third-party cookies, or delete cookies already stored. Blocking essential cookies may affect how this website works. You can also use your browser\u2019s private or incognito mode to limit cookie storage during a session.',
          ],
          bullets: [
            'Chrome: Settings, then Privacy and security, then Third-party cookies',
            'Safari: Settings or Preferences, then Privacy, then manage website data',
            'Firefox: Settings, then Privacy & Security, then Cookies and Site Data',
            'Edge: Settings, then Cookies and site permissions',
          ],
        },
        {
          heading: 'Updates to This Policy',
          paragraphs: [
            'We may update this Cookie Policy as the tools and services used on this website change. The latest version will always be available on this page. Our Privacy Policy explains more about how we handle personal information generally.',
          ],
        },
        {
          heading: 'Contact Us',
          paragraphs: [
            'Radhe Studios, Shop No. 1, Shakun Plaza, near Domino\u2019s, Jalna 431203, Maharashtra, India. Email: info@radhestudios.com. Phone / WhatsApp: +91 8010608195.',
          ],
        },
      ]}
      links={[
        { label: 'Privacy Policy', href: '/privacy-policy/' },
        { label: 'Terms of Service', href: '/terms/' },
        { label: 'Contact Us', href: '/contact/' },
      ]}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Cookie Policy — Radhe Studios',
        url: canonical,
      }}
      canonical={canonical}
    />
  )
}
