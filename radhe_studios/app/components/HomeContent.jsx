'use client'
import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import HeroSection from "./home/HeroSection"
import Info from "./home/Info"
import ClientShowcase from "./home/Clients"
import WorkCatalog from "./home/OwrWork"
const Loader = dynamic(() => import('./Loader'), { ssr: false })
export default function HomeContent() {
  const [, setIsLoaded] = useState(false)
  return (<><Loader onLoadingComplete={() => setIsLoaded(true)} /><HeroSection /><Info /><ClientShowcase /><WorkCatalog /></>)
}
