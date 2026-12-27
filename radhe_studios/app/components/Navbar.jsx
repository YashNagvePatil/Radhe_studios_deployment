'use client'
import React, { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger)

const Links = [
  { name: 'About Us', href: '/about-us/' },
  { name: 'Services', href: '/services/', ariaLabel: 'Services overview', subLinks: [
    { name: 'Political Marketing', href: '/services/political-marketing/' },
    { name: 'Business Marketing', href: '/services/business-marketing/' },
    { name: 'Influencer Marketing', href: '/services/influencer-marketing/' },
  ]},
  { name: 'Career', href: '/career/' },
  { name: 'Creators', href: '/creators/' },
  { name: 'Contact Us', href: '/contact/' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef(null)
  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: 'top top', end: 'max',
      onUpdate: (self) => {
        if (isOpen) return
        gsap.to(navRef.current, { yPercent: self.direction === 1 && self.scroll() > 120 ? -100 : 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
      },
    })
    return () => trigger.kill()
  }, [isOpen])

  return (
    <header ref={navRef} className="fixed top-0 left-0 w-full z-[100] isolate will-change-transform bg-gradient-to-r from-amber-400 via-amber-500 to-amber-700 shadow-lg shadow-black/20">
      <nav aria-label="Primary" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" aria-label="Radhe Studios home" className="shrink-0 inline-flex items-center min-h-[44px]">
            <Image src="/white-line-tranasperent.webp" alt="Radhe Studios" width={336} height={112} priority sizes="(max-width: 768px) 176px, 220px" className="w-44 md:w-[220px] h-auto object-contain" />
          </Link>
          <div className="hidden md:flex ml-10 items-center space-x-8">
            {Links.map((link) => link.subLinks ? (
              <div key={link.name} className="relative group">
                <Link href={link.href} aria-label={link.ariaLabel} className="min-h-[44px] inline-flex items-center gap-1 text-sm font-semibold text-black hover:text-white transition-colors duration-200 tracking-wide">
                  {link.name}
                  <svg aria-hidden="true" className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </Link>
                <div className="absolute top-full left-0 mt-1 w-60 rounded-xl bg-slate-950/95 border border-white/10 shadow-2xl backdrop-blur-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 scale-95 group-hover:scale-100 origin-top-left p-2 z-50">
                  {link.subLinks.map((sub) => <Link key={sub.name} href={sub.href} className="flex items-center min-h-[44px] px-4 py-3 rounded-lg text-sm text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-all">{sub.name}</Link>)}
                </div>
              </div>
            ) : (
              <Link key={link.name} href={link.href} className="min-h-[44px] inline-flex items-center text-sm font-semibold text-black hover:text-white transition-colors duration-200 tracking-wide relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-2 after:left-0 after:bg-black after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">{link.name}</Link>
            ))}
          </div>
          <button onClick={() => setIsOpen(!isOpen)} type="button" aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? 'Close main menu' : 'Open main menu'} className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-md text-black hover:text-white hover:bg-black/10 focus:outline-none cursor-pointer transition-all">
            <svg aria-hidden="true" className={`h-7 w-7 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-950/95 border-b border-white/5 ${isOpen ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav aria-label="Mobile" className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {Links.map((link) => link.subLinks ? (
            <div key={link.name} className="space-y-1">
              <span className="block px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">SERVICES</span>
              {link.subLinks.map((sub) => <Link key={sub.name} href={sub.href} onClick={() => setIsOpen(false)} className="flex items-center min-h-[44px] pl-8 pr-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-colors">{sub.name}</Link>)}
            </div>
          ) : <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="flex items-center min-h-[44px] px-3 py-3 rounded-md text-base font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors">{link.name}</Link>)}
        </nav>
      </div>
    </header>
  )
}
