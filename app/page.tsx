'use client'

import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import SpeakersSection from '@/components/sections/SpeakersSection'
import PartnersSection from '@/components/sections/PartnersSection'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* About Section */}
      <AboutSection />
      
      {/* Speakers Section */}
      <SpeakersSection />
      
      {/* Partners Section */}
      <PartnersSection />
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
