import Link from 'next/link'

// Shared template for SEO pages (services, cities, blog, case studies, legal).
// Matches homepage code theme: black background, amber accents, Geist font,
// rounded cards, hover lift/border transitions. Header/footer come from layout.
//
// Props:
//   eyebrow, title (H1), intro
//   breadcrumbs: [{label, href}] (last item = current page, href optional)
//   stats: [{value, label}]
//   sections: [{heading, body?, paragraphs?: [..], bullets?: [..]}]
//             (legacy [heading, body] arrays also accepted)
//   faqs: [{q, a}]
//   links: [{label, href}] related internal pages
//   externalLinks: [{label, href, description}] customer website /
//                  Instagram portfolio links (open in new tab)
//   schema: JSON-LD object or array of objects (FAQ/Breadcrumb added automatically)
//   canonical: absolute URL of this page (for breadcrumb/FAQ schema)
//   ctaTitle: optional CTA heading override
export default function SeoPage({
  eyebrow,
  title,
  intro,
  breadcrumbs = [],
  stats = [],
  sections = [],
  faqs = [],
  links = [],
  externalLinks = [],
  cardLinks = [],
  cardLinksTitle = 'Explore',
  schema,
  canonical,
  ctaTitle,
}) {
  const normalized = sections.map((s) =>
    Array.isArray(s) ? { heading: s[0], body: s[1] } : s
  )

  const jsonLd = []
  if (schema) jsonLd.push(...(Array.isArray(schema) ? schema : [schema]))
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
  if (breadcrumbs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.label,
        ...(b.href ? { item: `https://www.radhestudios.com${b.href}` } : {}),
      })),
    })
  }

  return (
    <section className="bg-black text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      {jsonLd.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <div className="max-w-7xl mx-auto min-w-0">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/60">
              {breadcrumbs.map((b, i) => (
                <li key={b.label} className="flex min-w-0 items-center gap-2 break-words [overflow-wrap:anywhere]">
                  {i > 0 && <span aria-hidden="true" className="text-amber-400">/</span>}
                  {b.href && i < breadcrumbs.length - 1 ? (
                    <Link href={b.href} className="hover:text-amber-300 transition-colors min-h-[44px] inline-flex items-center">
                      {b.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/85">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-amber-400 mb-4">{eyebrow}</p>
        <h1 className="text-3xl min-[420px]:text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight max-w-4xl break-words [overflow-wrap:anywhere]">{title}</h1>
        <p className="mt-6 text-base sm:text-lg text-white/75 font-light leading-relaxed max-w-3xl break-words [overflow-wrap:anywhere]">{intro}</p>

        {stats.length > 0 && (
          <div className="mt-10 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <p className="text-xl leading-tight break-words [overflow-wrap:anywhere] sm:text-2xl lg:text-3xl font-semibold text-amber-300">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-white/65 font-light leading-relaxed break-words [overflow-wrap:anywhere]">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {externalLinks.length > 0 && (
          <nav aria-label="Customer website and Instagram portfolio" className="mt-10 max-w-4xl">
            <h2 className="text-lg font-medium text-white/85 mb-4">View the Work Live</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {externalLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${l.label} (opens in a new tab)`}
                  className="group flex min-h-[44px] min-w-0 overflow-hidden flex-col justify-center rounded-2xl border border-amber-400/50 bg-amber-400/[0.06] p-4 sm:p-5 hover:bg-amber-400 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-sm sm:text-base font-semibold text-amber-300 group-hover:text-black transition-colors break-words [overflow-wrap:anywhere]">
                    {l.label} <span aria-hidden="true">↗</span>
                  </span>
                  {l.description && (
                    <span className="mt-1 text-sm text-white/65 font-light leading-relaxed group-hover:text-black/75 transition-colors break-words [overflow-wrap:anywhere]">
                      {l.description}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </nav>
        )}

        {cardLinks.length > 0 && (
          <nav aria-label={cardLinksTitle} className="mt-10">
            <h2 className="text-lg font-medium text-white/85 mb-4">{cardLinksTitle}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cardLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-label={l.label}
                  className="group flex min-h-[44px] min-w-0 overflow-hidden flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 hover:border-amber-400/50 hover:bg-amber-400 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-sm sm:text-base font-semibold text-amber-300 group-hover:text-black transition-colors break-words [overflow-wrap:anywhere]">
                    {l.label} <span aria-hidden="true">→</span>
                  </span>
                  {l.description && (
                    <span className="mt-1 text-sm text-white/65 font-light leading-relaxed group-hover:text-black/75 transition-colors break-words [overflow-wrap:anywhere]">
                      {l.description}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </nav>
        )}

        <div className="mt-12 space-y-6 max-w-4xl">
          {normalized.map((s) => (
            <article
              key={s.heading}
              className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8 hover:border-amber-400/50 transition-all duration-300"
            >
              <h2 className="text-lg sm:text-2xl font-medium text-amber-300 break-words [overflow-wrap:anywhere]">{s.heading}</h2>
              {s.body && (
                <p className="mt-3 text-sm sm:text-base text-white/70 font-light leading-relaxed break-words [overflow-wrap:anywhere]">{s.body}</p>
              )}
              {(s.paragraphs || []).map((p, i) => (
                <p key={i} className="mt-3 text-sm sm:text-base text-white/70 font-light leading-relaxed break-words [overflow-wrap:anywhere]">{p}</p>
              ))}
              {s.bullets && s.bullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm sm:text-base text-white/70 font-light leading-relaxed break-words [overflow-wrap:anywhere]">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span className="min-w-0 break-words [overflow-wrap:anywhere]">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {faqs.length > 0 && (
          <div className="mt-14 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight">Frequently Asked Questions</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 hover:border-amber-400/50 transition-all duration-300"
                >
                  <summary className="cursor-pointer list-none text-base sm:text-lg font-medium text-white min-h-[44px] flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="text-amber-400 transition-transform duration-300 group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-white/70 font-light leading-relaxed break-words [overflow-wrap:anywhere]">{f.a}</p>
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
                <Link
                  key={l.href + l.label}
                  href={l.href}
                  className="inline-flex max-w-full items-center min-h-[44px] rounded-full border border-amber-400/50 px-5 py-2 text-sm text-amber-300 hover:bg-amber-400 hover:text-black transition-all duration-300 break-words [overflow-wrap:anywhere] text-left"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        )}

        <div className="mt-14 min-w-0 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-black p-5 sm:p-8">
          <p className="text-lg sm:text-xl font-semibold">{ctaTitle || 'Tell your story with Radhe Studios, Jalna.'}</p>
          <p className="mt-2 text-sm sm:text-base text-black/75">
            Shop No. 1, Shakun Plaza, near Domino&apos;s, Jalna 431203 · info@radhestudios.com
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="tel:+918010608195"
              className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-slate-900 transition-colors"
            >
              Call +91 8010608195
            </a>
            <a
              href="https://wa.me/c/918010608195"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] rounded-full border border-black/40 px-6 py-3 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
            >
              WhatsApp Catalogue
            </a>
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center min-h-[44px] rounded-full border border-black/40 px-6 py-3 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
