import Link from 'next/link'
export default function SeoPage({ eyebrow, title, intro, sections = [], links = [] }) {
  return (
    <section className="bg-black text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-amber-400 mb-4">{eyebrow}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight max-w-4xl">{title}</h1>
        <p className="mt-6 text-base sm:text-lg text-white/75 font-light leading-relaxed max-w-3xl">{intro}</p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((s) => (
            <article key={s.heading} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300">
              <h2 className="text-xl font-medium text-amber-300">{s.heading}</h2>
              <p className="mt-3 text-sm sm:text-base text-white/70 font-light leading-relaxed">{s.body}</p>
            </article>
          ))}
        </div>
        {links.length > 0 && (
          <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-3">
            {links.map((l) => <Link key={l.href} href={l.href} className="inline-flex items-center min-h-[44px] rounded-full border border-amber-400/50 px-5 py-2 text-sm text-amber-300 hover:bg-amber-400 hover:text-black transition-all duration-300">{l.label}</Link>)}
          </nav>
        )}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-black p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-lg sm:text-xl font-semibold">Tell your story with Radhe Studios, Jalna.</p>
          <Link href="/contact/" className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-slate-900 transition-colors">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}
