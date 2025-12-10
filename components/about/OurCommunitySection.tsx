'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Users, Heart, Eye, Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react'

export default function OurCommunitySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>([false, false, false])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      quote: "Finally, a brand that matches my values without compromising on style. The quality is exceptional.",
      author: "Sarah M.",
      role: "Customer since 2023",
      rating: 5,
    },
    {
      quote: "The transparency is refreshing. I know exactly where my clothes come from and who made them.",
      author: "James L.",
      role: "Verified Buyer",
      rating: 5,
    },
    {
      quote: "These pieces have become the foundation of my wardrobe. Timeless and sustainable.",
      author: "Priya K.",
      role: "Loyal Customer",
      rating: 5,
    },
  ]

  const communityStats = [
    { icon: Users, value: '50K+', label: 'Community Members' },
    { icon: Heart, value: '98%', label: 'Satisfaction Rate' },
    { icon: Eye, value: 'XS-3XL', label: 'Size Range' },
  ]

  const handleImageLoad = (index: number) => {
    setImagesLoaded(prev => {
      const newState = [...prev]
      newState[index] = true
      return newState
    })
  }

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-[#8A6DFF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* Section Tag */}
          <div 
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 text-pink-600 text-sm font-medium mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
          >
            <Heart className="w-3.5 h-3.5" />
            Community
          </div>

          <h2 
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3 sm:mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '100ms' }}
          >
            Our Community
          </h2>
          <p 
            className={`text-base sm:text-lg md:text-xl text-[#6C757D] max-w-xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            Designed with you, not just for you.
          </p>
        </div>

        {/* Community Stats */}
        <div 
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '300ms' }}
        >
          {communityStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div 
                key={stat.label}
                className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-0 p-4 sm:p-0 bg-gray-50 sm:bg-transparent rounded-xl sm:rounded-none group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#8A6DFF]/10 to-pink-500/10 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#8A6DFF]" />
                </div>
                <div className="flex-1 sm:flex-none">
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-0.5 sm:mb-1">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-[#6C757D]">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Content Cards */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#8A6DFF]" />
              Co-Created Collections
            </h3>
            <p className="text-[#6C757D] leading-relaxed">
              Your feedback shapes our collections. From fit adjustments to color requests, 
              we listen—and act. Our design process includes real customer input at every stage.
            </p>
          </div>
          
          <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              Inclusive by Design
            </h3>
            <p className="text-[#6C757D] leading-relaxed">
              Fashion is for everyone. Our size range spans XS–3XL, our imagery reflects 
              diverse bodies and identities, and our language never assumes.
            </p>
          </div>
        </div>

        {/* Transparency Card */}
        <div 
          className={`mb-12 sm:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="relative p-6 sm:p-8 md:p-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#8A6DFF] to-[#7C61E8] text-white overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px',
              }} />
            </div>
            
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0">
                <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">Radical Transparency</h3>
                <p className="opacity-90 text-sm sm:text-base">
                  Every product page shows the true cost breakdown: materials, labor, shipping, 
                  and our margin. No hidden markups. No smoke and mirrors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className={`mb-12 sm:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-gray-100">
            <Quote className="w-8 h-8 sm:w-12 sm:h-12 text-[#8A6DFF]/20 absolute top-4 left-4 sm:top-8 sm:left-8" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              
              <p className="text-lg sm:text-xl md:text-2xl text-[#1A1A1A] italic mb-4 sm:mb-6 leading-relaxed px-2">
                &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
              </p>
              
              <div>
                <p className="font-semibold text-[#1A1A1A]">{testimonials[activeTestimonial].author}</p>
                <p className="text-xs sm:text-sm text-[#6C757D]">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button 
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="p-2 rounded-full bg-gray-100 hover:bg-[#8A6DFF] hover:text-white transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeTestimonial ? 'w-8 bg-[#8A6DFF]' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
              
              <button 
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="p-2 rounded-full bg-gray-100 hover:bg-[#8A6DFF] hover:text-white transition-all duration-300"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Community Gallery */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '700ms' }}
        >
          {[103, 104, 105].map((imgId, index) => (
            <div 
              key={imgId}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{ transitionDelay: `${800 + index * 100}ms` }}
            >
              {/* Loading shimmer */}
              {!imagesLoaded[index] && (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:400%_100%]" />
              )}
              
              <Image
                src={`https://picsum.photos/400/533?random=${imgId}`}
                alt="Diverse community member wearing AuraStyle clothing in authentic daily moment"
                fill
                className={`object-cover transition-all duration-700 group-hover:scale-110 ${imagesLoaded[index] ? 'opacity-100' : 'opacity-0'}`}
                sizes="(max-width: 768px) 100vw, 33vw"
                onLoad={() => handleImageLoad(index)}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-medium mb-1">@aurastyle_community</p>
                <p className="text-sm opacity-80">Share your style with us</p>
              </div>

              {/* Heart icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}