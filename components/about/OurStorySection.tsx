'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Calendar, Target, Heart, ArrowRight } from 'lucide-react'

export default function OurStorySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const milestones = [
    { year: '2023', icon: Calendar, title: 'Founded', description: 'AuraStyle launches with a mission' },
    { year: '2024', icon: Target, title: '10K+ Customers', description: 'Growing conscious community' },
    { year: '2025', icon: Heart, title: 'B Corp Pending', description: 'Pursuing certification' },
  ]

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-3">
            {/* Section Tag */}
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8A6DFF]/10 text-[#8A6DFF] text-sm font-medium mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6DFF] animate-pulse" />
              About Us
            </div>

            <h2 
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4 sm:mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              Our Story
            </h2>

            <p 
              className={`text-base sm:text-lg md:text-xl text-[#6C757D] mb-6 sm:mb-8 font-light transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '200ms' }}
            >
              Born from a simple belief: fashion should honor both people and planet.
            </p>
            
            <div 
              className={`space-y-5 text-[#1A1A1A] leading-relaxed transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '300ms' }}
            >
              <p className="text-base md:text-lg">
                Launched in 2023, AuraStyle emerged from a desire to redefine modern elegance 
                with integrity. We saw an industry caught between fast trends and inaccessible 
                luxury—and knew there was a better way.
              </p>
              <p className="text-base md:text-lg">
                Our approach is rooted in restraint. Minimal silhouettes that transcend seasons. 
                Thoughtful details that reveal themselves over time. Every piece is designed to 
                be worn, loved, and kept.
              </p>
              <p className="text-base md:text-lg">
                We create clothing that respects your values without compromising on style. 
                Transparency isn't a marketing tactic—it's our operating system.
              </p>
            </div>

            {/* Milestones */}
            <div 
              className={`mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon
                return (
                  <div 
                    key={milestone.year}
                    className="group relative p-3 sm:p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-[#8A6DFF]/30 hover:shadow-lg transition-all duration-300 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-0"
                    style={{ transitionDelay: `${500 + index * 100}ms` }}
                  >
                    <div className="flex items-center gap-2 sm:mb-2">
                      <Icon className="w-4 h-4 text-[#8A6DFF]" />
                      <span className="text-sm font-bold text-[#8A6DFF]">{milestone.year}</span>
                    </div>
                    <div className="flex-1 sm:flex-none">
                      <h4 className="font-semibold text-[#1A1A1A] text-sm mb-0.5 sm:mb-1">{milestone.title}</h4>
                      <p className="text-xs text-[#6C757D]">{milestone.description}</p>
                    </div>
                    
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 rounded-xl bg-[#8A6DFF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                )
              })}
            </div>

            {/* CTA Link */}
            <div 
              className={`mt-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <a 
                href="#conscious-craft" 
                className="inline-flex items-center gap-2 text-[#8A6DFF] font-medium group hover:gap-3 transition-all duration-300"
              >
                Learn about our process
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          
          {/* Image */}
          <div 
            className={`lg:col-span-2 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#8A6DFF]/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#8A6DFF]/5 rounded-full blur-3xl" />
              
              {/* Main image container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group">
                {/* Loading shimmer */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:400%_100%]" />
                )}
                
                <Image
                  src="https://picsum.photos/600/750?random=101"
                  alt="AuraStyle founder reviewing design sketches in natural light studio"
                  fill
                  className={`object-cover transition-all duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  onLoad={() => setImageLoaded(true)}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Caption on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm font-medium">Our Design Studio</p>
                  <p className="text-xs opacity-80">Where ideas become reality</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-3 left-2 sm:-left-3 md:-left-6 bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-xl animate-float-slow">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#8A6DFF] to-[#C084FC] flex items-center justify-center">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="white" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">10K+</p>
                    <p className="text-[10px] sm:text-xs text-[#6C757D]">Happy Customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}