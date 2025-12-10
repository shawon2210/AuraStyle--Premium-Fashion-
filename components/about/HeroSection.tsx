'use client'

import { useEffect, useState, useRef } from 'react'
import { Sparkles, Leaf, Heart } from 'lucide-react'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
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
      className="relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out scale-105"
        style={{ 
          backgroundImage: 'url(https://picsum.photos/1920/800?random=100)',
          transform: `translate(${(mousePosition.x - 50) * 0.02}%, ${(mousePosition.y - 50) * 0.02}%) scale(1.05)`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        
        {/* Animated Grain Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating Icons */}
        <div 
          className={`absolute top-20 left-10 md:left-20 transition-all duration-1000 ${isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="animate-float-slow">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-white/60" />
          </div>
        </div>
        <div 
          className={`absolute top-40 right-10 md:right-32 transition-all duration-1000 ${isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ transitionDelay: '800ms' }}
        >
          <div className="animate-float" style={{ animationDelay: '-2s' }}>
            <Leaf className="w-6 h-6 md:w-8 md:h-8 text-white/50" />
          </div>
        </div>
        <div 
          className={`absolute bottom-32 left-1/4 transition-all duration-1000 ${isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ transitionDelay: '1000ms' }}
        >
          <div className="animate-float-slow" style={{ animationDelay: '-4s' }}>
            <Heart className="w-6 h-6 md:w-8 md:h-8 text-white/40" />
          </div>
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-[#8A6DFF]/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-[#8A6DFF]/15 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '-2s' }} />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-3xl mx-auto">
        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 sm:mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs sm:text-sm font-medium">Sustainable Fashion Since 2023</span>
        </div>

        {/* Headline */}
        <h1 
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <span className="block">Designed with</span>
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#8A6DFF] via-[#C084FC] to-[#8A6DFF] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
              Intention
            </span>
            {/* Decorative underline */}
            <svg 
              className="absolute -bottom-2 left-0 w-full h-3 text-[#8A6DFF]/60"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
            >
              <path 
                d="M0,8 Q50,0 100,8 T200,8" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-draw-line"
              />
            </svg>
          </span>
        </h1>

        {/* Subheadline */}
        <p 
          className={`text-sm sm:text-base md:text-lg lg:text-xl opacity-90 max-w-xl mx-auto mb-6 sm:mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '600ms' }}
        >
          Timeless fashion crafted for conscious living
        </p>

        {/* Scroll Indicator */}
        <div 
          className={`mt-6 sm:mt-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '1000ms' }}
        >
          <div className="flex flex-col items-center gap-1.5 sm:gap-2">
            <span className="text-xs sm:text-sm text-white/60 font-medium tracking-wider uppercase">Discover Our Story</span>
            <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-white/40 flex justify-center p-1.5 sm:p-2">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}