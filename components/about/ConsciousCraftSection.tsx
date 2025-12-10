'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Leaf, Droplets, Recycle, Shield, Award, CheckCircle } from 'lucide-react'

export default function ConsciousCraftSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [activeTab, setActiveTab] = useState<'materials' | 'process'>('materials')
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

  const materials = [
    { 
      icon: Leaf, 
      name: 'Organic Cotton', 
      description: 'GOTS-certified, grown without synthetic pesticides',
      color: 'bg-green-500',
    },
    { 
      icon: Droplets, 
      name: 'TENCEL™ Lyocell', 
      description: 'Made from sustainably sourced wood pulp, closed-loop process',
      color: 'bg-blue-500',
    },
    { 
      icon: Recycle, 
      name: 'Recycled Polyester', 
      description: 'Diverts plastic bottles from landfills, reduces virgin material use',
      color: 'bg-teal-500',
    },
  ]

  const processes = [
    { 
      icon: Shield, 
      name: 'Ethical Factories', 
      description: 'Fair wages, safe conditions, regular third-party audits',
      color: 'bg-purple-500',
    },
    { 
      icon: Droplets, 
      name: 'Low-Impact Dyes', 
      description: 'OEKO-TEX certified, minimal water waste',
      color: 'bg-cyan-500',
    },
    { 
      icon: Award, 
      name: 'Small-Batch Production', 
      description: 'Made-to-order model reduces overstock by 40%',
      color: 'bg-amber-500',
    },
  ]

  const certifications = [
    { emoji: '🌿', name: 'GOTS Certified', description: 'Global Organic Textile Standard' },
    { emoji: '🤝', name: 'Fair Trade', description: 'Ethical labor practices' },
    { emoji: '♻️', name: 'GRS', description: 'Global Recycled Standard' },
  ]

  return (
    <section 
      ref={sectionRef} 
      id="conscious-craft"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-[#F8F9FA] to-white relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8A6DFF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Image Column */}
          <div 
            className={`lg:col-span-2 order-2 lg:order-1 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="sticky top-32">
              <div className="relative">
                {/* Decorative frame */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#8A6DFF]/20 to-green-500/20 rounded-3xl blur-xl opacity-50" />
                
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl group">
                  {/* Loading shimmer */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:400%_100%]" />
                  )}
                  
                  <Image
                    src="https://picsum.photos/600/600?random=102"
                    alt="Close-up of GOTS-certified organic cotton fabric showing natural texture"
                    fill
                    className={`object-cover transition-all duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    onLoad={() => setImageLoaded(true)}
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Floating Stats Card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-5 shadow-xl animate-float">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-[#1A1A1A]">95%</p>
                      <p className="text-xs text-[#6C757D]">Sustainable Materials</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Column */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Section Tag */}
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
            >
              <Leaf className="w-3.5 h-3.5" />
              Sustainability
            </div>

            <h2 
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3 sm:mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              Conscious Craft
            </h2>
            <p 
              className={`text-base sm:text-lg md:text-xl text-[#6C757D] mb-6 sm:mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '200ms' }}
            >
              Every thread tells a story of care.
            </p>
            
            {/* Tab Navigation */}
            <div 
              className={`flex gap-2 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '300ms' }}
            >
              <button
                onClick={() => setActiveTab('materials')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === 'materials'
                    ? 'bg-[#8A6DFF] text-white shadow-lg shadow-[#8A6DFF]/25'
                    : 'bg-gray-100 text-[#6C757D] hover:bg-gray-200'
                }`}
              >
                Materials We Choose
              </button>
              <button
                onClick={() => setActiveTab('process')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === 'process'
                    ? 'bg-[#8A6DFF] text-white shadow-lg shadow-[#8A6DFF]/25'
                    : 'bg-gray-100 text-[#6C757D] hover:bg-gray-200'
                }`}
              >
                How We Make It
              </button>
            </div>

            {/* Tab Content */}
            <div 
              className={`space-y-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              {(activeTab === 'materials' ? materials : processes).map((item, index) => {
                const Icon = item.icon
                return (
                  <div 
                    key={item.name}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 hover:border-[#8A6DFF]/30 hover:shadow-lg transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1A1A1A] mb-1 group-hover:text-[#8A6DFF] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-sm text-[#6C757D]">{item.description}</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>
                )
              })}
            </div>
            
            {/* Certifications */}
            <div 
              className={`mt-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '500ms' }}
            >
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-5 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#8A6DFF]" />
                Our Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {certifications.map((cert, index) => (
                  <div 
                    key={cert.name}
                    className="group flex sm:flex-col sm:text-center items-center sm:items-stretch gap-3 sm:gap-0 p-4 sm:p-5 bg-white rounded-xl border border-gray-100 hover:border-[#8A6DFF]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    style={{ animationDelay: `${600 + index * 100}ms` }}
                  >
                    <div className="text-3xl sm:text-4xl sm:mb-3 group-hover:scale-125 transition-transform duration-300 group-hover:animate-bounce">
                      {cert.emoji}
                    </div>
                    <div className="flex-1 sm:flex-none">
                      <div className="text-sm font-semibold text-[#1A1A1A] mb-0.5 sm:mb-1">{cert.name}</div>
                      <div className="text-xs text-[#6C757D]">{cert.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}