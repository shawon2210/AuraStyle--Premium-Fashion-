'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ShoppingBag, FileText, Users, ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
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

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section 
      ref={sectionRef} 
      onMouseMove={handleMouseMove}
      className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8F9FA] to-white" />
      
      {/* Interactive gradient blob */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none transition-all duration-1000 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(138,109,255,0.3) 0%, rgba(192,132,252,0.2) 50%, transparent 70%)',
          left: `calc(${mousePosition.x}% - 300px)`,
          top: `calc(${mousePosition.y}% - 300px)`,
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 animate-float-slow opacity-20">
        <Sparkles className="w-8 h-8 text-[#8A6DFF]" />
      </div>
      <div className="absolute bottom-20 right-10 animate-float opacity-20" style={{ animationDelay: '-2s' }}>
        <Sparkles className="w-6 h-6 text-[#8A6DFF]" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#8A6DFF]/10 text-[#8A6DFF] text-xs sm:text-sm font-medium mb-4 sm:mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Join the Movement
        </div>

        <h2 
          className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-3 sm:mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '100ms' }}
        >
          Experience the{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#8A6DFF] via-[#C084FC] to-[#8A6DFF] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
              Difference
            </span>
          </span>
        </h2>
        <p 
          className={`text-sm sm:text-base md:text-lg text-[#6C757D] mb-6 sm:mb-8 max-w-xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '200ms' }}
        >
          Explore our latest collection of conscious essentials designed with intention and crafted for lasting style.
        </p>
        
        {/* CTA Button */}
        <div 
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '300ms' }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-[#8A6DFF] to-[#7C61E8] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl hover:shadow-[#8A6DFF]/25 transition-all duration-300 hover:-translate-y-1 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            Shop the Collection
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {/* Secondary Links */}
        <div 
          className={`mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12">
            <a
              href="#"
              className="group flex items-center gap-3 text-[#6C757D] hover:text-[#8A6DFF] transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-[#8A6DFF]/10 flex items-center justify-center transition-colors duration-300">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-medium text-[#1A1A1A] group-hover:text-[#8A6DFF] transition-colors">Sustainability Report</p>
                <p className="text-sm text-[#6C757D]">Read our 2024 impact</p>
              </div>
            </a>
            
            <div className="hidden sm:block w-px h-12 bg-gray-200" />
            
            <button
              className="group flex items-center gap-3 text-[#6C757D] hover:text-[#8A6DFF] transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-[#8A6DFF]/10 flex items-center justify-center transition-colors duration-300">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-medium text-[#1A1A1A] group-hover:text-[#8A6DFF] transition-colors">Join Our Community</p>
                <p className="text-sm text-[#6C757D]">50K+ conscious shoppers</p>
              </div>
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div 
          className={`mt-8 sm:mt-12 flex flex-wrap justify-center items-center gap-2 sm:gap-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '500ms' }}
        >
          {['🌿 GOTS Certified', '🤝 Fair Trade', '♻️ Carbon Neutral', '📦 Free Returns'].map((badge, index) => (
            <span 
              key={badge}
              className="text-xs sm:text-sm text-[#6C757D] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gray-50 border border-gray-100"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}