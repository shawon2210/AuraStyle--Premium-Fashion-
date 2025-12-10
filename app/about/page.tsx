'use client'

import { ChevronRight, Home } from 'lucide-react'
import { useEffect, useState } from 'react'
import HeroSection from '@/components/about/HeroSection'
import OurStorySection from '@/components/about/OurStorySection'
import ConsciousCraftSection from '@/components/about/ConsciousCraftSection'
import OurCommunitySection from '@/components/about/OurCommunitySection'
import TheFutureSection from '@/components/about/TheFutureSection'
import CTASection from '@/components/about/CTASection'

export default function AboutPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav 
          className={`flex items-center space-x-2 text-sm transition-all duration-500 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
        >
          <a 
            href="/" 
            className="flex items-center gap-1 text-[#6C757D] hover:text-[#8A6DFF] transition-colors duration-200"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </a>
          <ChevronRight className="w-4 h-4 text-[#6C757D]" />
          <span className="text-[#1A1A1A] font-medium">About</span>
        </nav>
      </div>

      {/* Page Sections */}
      <HeroSection />
      <OurStorySection />
      <ConsciousCraftSection />
      <OurCommunitySection />
      <TheFutureSection />
      <CTASection />
    </div>
  )
}