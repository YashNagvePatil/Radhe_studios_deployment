'use client'

import React from 'react';
import Image from 'next/image';
import FaqLinks from '@/app/components/FaqLinks';

const  page = () => {
  const services = [
    {
      id: "01",
      tag: "MARKET POSITIONING",
      title: "Why social presence dictates consumer trust",
      description:
        "Customers increasingly check social media before they buy. A clear, active presence with real people talking about your brand helps them trust you before they enquire or visit.",
      points: [
        "Helps your brand look established and credible",
        "Direct feedback loops with your core target demographic",
        "Supports enquiries across your other channels",
        "Controls your brand's narrative in a crowded marketplace"
      ],
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Social media network architecture and engagement metrics",
      reverse: false // Left Text | Right Image
    },
    {
      id: "02",
      tag: "PERFORMANCE ADS & FUNNELS",
      title: "Creator and ad campaigns planned around clear goals",
      description:
        "Random boosting rarely works well. We plan targeted campaigns across Meta and Google, often supported by creator content, to reach relevant audiences and encourage enquiries.",
      points: [
        "Audience targeting based on location, interests and intent",
        "Retargeting to remind interested visitors about your offer",
        "Rigorous creative testing: hooks, angles, and offer framing",
        "Campaign reporting on reach, clicks and enquiries"
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Performance advertising analytics and conversion funnel data",
      reverse: true // Left Image | Right Text
    },
    {
      id: "03",
      tag: "CREATIVE PRODUCTION",
      title: "Scroll-stopping ad creatives and short-form media",
      description:
        "Strong creative decides whether people stop and watch. We produce short-form video, studio visuals, and authentic creator content designed to earn attention quickly and explain your offer clearly.",
      points: [
        "Short-form video for Instagram Reels and YouTube Shorts",
        "User-Generated Content (UGC) creator pipeline management",
        "Direct-response static graphics and dynamic ad variations",
        "Clear opening hooks suited to each platform"
      ],
      image: "https://images.unsplash.com/photo-1542744094-3a3121699499?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Digital creative studio working on video production assets",
      reverse: false // Left Text | Right Image
    },
    {
      id: "04",
      tag: "BRAND SCALING",
      title: "Steady expansion from test budgets, step by step",
      description:
        "We look beyond likes and impressions. Campaigns focus on enquiries, understanding customer acquisition costs, and growth your business can sustain.",
      points: [
        "Cross-platform budget allocation and real-time pacing",
        "Tracking customer acquisition cost (CAC) over time",
        "Clear reporting so you can see where enquiries come from",
        "Scaling step by step: expanding what works, refreshing the rest"
      ],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Strategic growth overview and cross-channel campaign tracking",
      reverse: true // Left Image | Right Text
    }
  ];

  return (
    <>
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500/20 selection:text-amber-300 overflow-hidden">
      
      {/* Brand Background Gradient Overlays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />

      {/* Subtle Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Accent Line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent w-full" />

      {/* Hero Header */}
      <header className="relative border-b border-slate-800/60 px-6 py-20 lg:py-28 max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 font-mono text-[11px] text-amber-300 tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse inline-block" />
            <span>Radhe Talent // Influencer & Creator Marketing</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-slate-100 leading-[1.15]">
            Turn social media into a <br />
            <span className="italic bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent font-normal">
              trusted channel
            </span> for brand legacy.
          </h1>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
            Through Radhe Talent, our creator division, we connect brands with suitable local creators and support campaigns with planned content, clear briefs and honest reporting.
          </p>

          <div className="pt-2 flex flex-wrap gap-2.5 text-xs font-mono text-slate-400">
            <span className="px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800/80">CREATOR REELS</span>
            <span className="px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800/80">UGC CONTENT</span>
            <span className="px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800/80">STORIES & EVENTS</span>
            <span className="px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800/80">CAMPAIGN REPORTING</span>
          </div>
        </div>

        {/* Brand Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-800/60 pt-8">
          <div>
            <div className="font-mono text-2xl font-semibold text-slate-100">Local</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">Jalna & Marathwada Creators</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold text-amber-400">Clear</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">Briefs & Approvals</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold text-slate-100">UGC</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">Reels, Stories & Reviews</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold text-slate-100">Report</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">Campaign Summary Shared</div>
          </div>
        </div>
      </header>

      {/* Main Alternating Sections */}
      <main className="relative max-w-7xl mx-auto px-6 py-16 space-y-24">
        {services.map((item) => (
          <section
            key={item.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center pb-20 border-b border-slate-900 ${
              item.reverse ? "lg:grid-flow-dense" : ""
            }`}
          >
            {/* Text Content Block */}
            <div
              className={`space-y-6 lg:col-span-6 ${
                item.reverse ? "lg:col-start-7" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-amber-400 font-medium">
                  {item.id}
                </span>
                <span className="text-slate-700">/</span>
                <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase">
                  {item.tag}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-light text-slate-100 tracking-tight leading-snug">
                {item.title}
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
                {item.description}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-slate-900">
                {item.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 font-light">
                    <span className="text-amber-500/80 font-mono select-none">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Glowing Image Block */}
            <div
              className={`lg:col-span-6 ${
                item.reverse ? "lg:col-start-1" : ""
              }`}
            >
              <div className="relative group">
                
                {/* 🌟 Warm Amber Glow Behind Image */}
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/30 via-amber-600/20 to-amber-400/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 pointer-events-none" />

                {/* Main Image Frame */}
                <div className="relative p-1.5 bg-slate-900/90 border border-slate-800/90 rounded-xl shadow-2xl overflow-hidden backdrop-blur-sm">
                  <div className="relative overflow-hidden rounded-lg bg-slate-950 aspect-[16/10]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="w-full h-full object-cover object-center grayscale-[15%] contrast-[1.05] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                    />
                    {/* Subtle Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent group-hover:opacity-0 transition-opacity pointer-events-none" />
                  </div>
                </div>

              </div>
            </div>
          </section>
        ))}
      </main>

      {/* CTA Footer Section */}
      <footer className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="relative p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-slate-900/60 to-slate-950/80 border border-amber-500/30 text-center space-y-6 backdrop-blur-md shadow-2xl overflow-hidden">
          
          {/* Subtle Ambient Backdrop inside CTA */}
          <div className="absolute inset-0 bg-amber-500/5 blur-2xl pointer-events-none" />

          <div className="inline-block font-mono text-xs text-amber-400 tracking-wider uppercase">
            // NEXT STEPS
          </div>
          
          <h2 className="text-2xl sm:text-4xl font-serif font-light text-slate-100 tracking-tight max-w-xl mx-auto">
            Ready to give your brand a story worth remembering?
          </h2>
          
          <p className="text-slate-400 text-sm max-w-md mx-auto font-light">
            Book a consultation to discuss your brand, your audience and the kind of creators who would suit your campaign.
          </p>

          <div className="pt-2">
            <button className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-medium text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all shadow-lg shadow-amber-500/10">
              Schedule Growth Audit
            </button>
          </div>
        </div>
      </footer>

    </div>
      <FaqLinks
        faqs={[
        {
                "q": "How much does it cost?",
                "a": "Pricing depends on the scope of work, so we do not publish fixed packages. After a short discussion about your goals, we share a customised proposal. Call +91 8010608195 or write to info@radhestudios.com to start."
        },
        {
                "q": "What is Radhe Talent?",
                "a": "Radhe Talent is the creator and influencer division of Radhe Studios. It connects brands with creators for reels, stories, UGC, product reviews and event coverage, with clear briefs and approval steps."
        },
        {
                "q": "How do you choose creators for a brand?",
                "a": "We look at the creator's audience, location, content style and fit with your product, not just follower count. For local businesses, a trusted Jalna or Marathwada creator often works better than a distant large account."
        },
        {
                "q": "Can you guarantee sales from a creator campaign?",
                "a": "No. Creator campaigns build awareness and trust and can support enquiries, but sales depend on your offer, price and follow-up as well. We report reach and response honestly after each campaign."
        }
]}
        links={[
        {
                "label": "Radhe Talent Creators",
                "href": "/creators/radhe-talent/"
        },
        {
                "label": "Social Media Marketing",
                "href": "/services/social-media-marketing/"
        },
        {
                "label": "Content Creation",
                "href": "/services/content-creation/"
        },
        {
                "label": "Business Marketing",
                "href": "/services/business-marketing/"
        },
        {
                "label": "Digital Marketing Agency in Jalna",
                "href": "/digital-marketing-agency-jalna/"
        },
        {
                "label": "Digital Marketing Agency in Chhatrapati Sambhajinagar",
                "href": "/digital-marketing-agency-chhatrapati-sambhajinagar/"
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
                "label": "Contact Us",
                "href": "/contact/"
        }
]}
        canonical="https://www.radhestudios.com/services/influencer-marketing/"
      />
    </>
  );
}

  export default page 