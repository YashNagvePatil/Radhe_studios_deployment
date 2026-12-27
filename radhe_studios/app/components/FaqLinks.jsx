import Link from 'next/link'

// FAQ + related-links block for original design pages (political/business/
// influencer services, creators, about, career). Same homepage theme as SeoPage.
export default function FaqLinks({ faqs = [], links = [], canonical }) {
  const jsonLd = []
  if (faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      ...(canonical ? { url: canonical } : {}),
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  return (
    <section className="bg-black text-white pb-20 px-4 sm:px-6 lg:px-8">
      {jsonLd.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <div className="max-w-7xl mx-auto">
        {faqs.length > 0 && (
          <div className="max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight">Frequently Asked Questions</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 hover:border-amber-400/50 transition-all duration-300">
                  <summary className="cursor-pointer list-none text-base sm:text-lg font-medium text-white min-h-[44px] flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="text-amber-400 transition-transform duration-300 group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-white/70 font-light leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
        {links.length > 0 && (
          <nav aria-label="Related pages" className="mt-12">
            <h2 className="text-lg font-medium text-white/85 mb-4">Explore More</h2>
            <div className="flex flex-wrap gap-3">
              {links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="inline-flex items-center min-h-[44px] rounded-full border border-amber-400/50 px-5 py-2 text-sm text-amber-300 hover:bg-amber-400 hover:text-black transition-all duration-300">
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </section>
  )
}
