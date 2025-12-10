'use client'

import { useEffect, useRef, useState } from 'react'
import { Target, Recycle, Heart, Package, Wrench, Leaf, TrendingUp, CheckCircle } from 'lucide-react'

export default function TheFutureSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedValues, setAnimatedValues] = useState({ carbon: 0, recycled: 0, circular: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const hasAnimated = useRef(false)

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

  // Animate progress bars when visible
  useEffect(() => {
    if (isVisible && !hasAnimated.current) {
      hasAnimated.current = true
      const duration = 2000
      const steps = 60
      const interval = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)

        setAnimatedValues({
          carbon: Math.round(35 * easeOutQuart),
          recycled: Math.round(60 * easeOutQuart),
          circular: Math.round(45 * easeOutQuart),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
        }
      }, interval)

      return () => clearInterval(timer)
    }
  }, [isVisible])

  const commitments = [
    { 
      icon: Target, 
      title: 'Net-Zero Emissions', 
      description: 'Carbon-neutral operations and supply chain',
      color: 'bg-green-500',
    },
    { 
      icon: Recycle, 
      title: '100% Circular', 
      description: 'Every garment designed for repair, resale, or recycling',
      color: 'bg-blue-500',
    },
    { 
      icon: Heart, 
      title: 'Living Wages', 
      description: 'Fair compensation for every worker in our value chain',
      color: 'bg-pink-500',
    },
  ]

  const initiatives = [
    { 
      icon: Package, 
      title: 'Take-Back Program', 
      description: 'Return worn items for store credit, we handle recycling',
    },
    { 
      icon: Wrench, 
      title: 'Repair Guides', 
      description: 'Free video tutorials to extend garment life',
    },
    { 
      icon: Leaf, 
      title: 'Packaging Redesign', 
      description: 'Compostable mailers launching Q2 2025',
    },
  ]

  const progressBars = [
    { 
      label: 'Carbon Reduction', 
      current: animatedValues.carbon, 
      target: 100, 
      year: '2030',
      color: 'from-green-400 to-green-600',
    },
    { 
      label: 'Recycled Materials', 
      current: animatedValues.recycled, 
      target: 80, 
      year: '2027',
      color: 'from-blue-400 to-blue-600',
    },
    { 
      label: 'Circular Products', 
      current: animatedValues.circular, 
      target: 100, 
      year: '2030',
      color: 'from-purple-400 to-purple-600',
    },
  ]

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-[#F8F9FA] to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#8A6DFF]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Content */}
          <div>
            {/* Section Tag */}
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              Our Vision
            </div>

            <h2 
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3 sm:mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              The Future We're Building
            </h2>
            <p 
              className={`text-base sm:text-lg md:text-xl text-[#6C757D] mb-6 sm:mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '200ms' }}
            >
              Sustainability isn't a destination—it's a daily practice.
            </p>
            
            {/* 2030 Commitments */}
            <div 
              className={`mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '300ms' }}
            >
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#8A6DFF]" />
                Our 2030 Commitments
              </h3>
              <div className="space-y-4">
                {commitments.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div 
                      key={item.title}
                      className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 hover:border-green-500/30 hover:shadow-lg transition-all duration-300"
                      style={{ transitionDelay: `${400 + index * 100}ms` }}
                    >
                      <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#1A1A1A] mb-1 flex items-center gap-2">
                          {item.title}
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        </h4>
                        <p className="text-sm text-[#6C757D]">{item.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* Active Initiatives */}
            <div 
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '700ms' }}
            >
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 sm:mb-6 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-green-500" />
                Active Initiatives
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {initiatives.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div 
                      key={item.title}
                      className="group p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-[#8A6DFF]/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-0"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#8A6DFF]/10 flex items-center justify-center sm:mb-3 group-hover:bg-[#8A6DFF]/20 transition-colors duration-300 flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#8A6DFF]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] text-sm mb-0.5 sm:mb-1">{item.title}</h4>
                        <p className="text-xs text-[#6C757D]">{item.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          
          {/* Right Column - Progress Tracker */}
          <div 
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="sticky top-24 sm:top-32">
              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#8A6DFF] to-[#7C61E8] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">Progress Tracker</h3>
                    <p className="text-xs sm:text-sm text-[#6C757D]">Real-time sustainability metrics</p>
                  </div>
                </div>
                
                <div className="space-y-6 sm:space-y-8">
                  {progressBars.map((bar, index) => (
                    <div key={bar.label}>
                      <div className="flex justify-between mb-2 sm:mb-3">
                        <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">{bar.label}</span>
                        <span className="text-xs sm:text-sm font-bold text-[#8A6DFF]">
                          {bar.current}%<span className="text-[#6C757D] font-normal"> / {bar.target}%</span>
                        </span>
                      </div>
                      <div className="relative w-full h-3 sm:h-4 bg-gray-100 rounded-full overflow-hidden">
                        {/* Background pattern */}
                        <div className="absolute inset-0 opacity-20" style={{
                          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(0,0,0,0.05) 10px, rgba(0,0,0,0.05) 20px)`,
                        }} />
                        
                        {/* Progress bar */}
                        <div 
                          className={`h-full rounded-full bg-gradient-to-r ${bar.color} transition-all duration-1000 ease-out relative overflow-hidden`}
                          style={{ width: `${(bar.current / bar.target) * 100}%` }}
                        >
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>

                        {/* Target marker */}
                        <div 
                          className="absolute top-0 bottom-0 w-0.5 bg-gray-300"
                          style={{ left: '100%' }}
                        />
                      </div>
                      <p className="text-xs text-[#6C757D] mt-2 flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        Target: {bar.target}% by {bar.year}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Impact Summary */}
                <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100/50 border border-green-200/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-green-800">On Track</p>
                      <p className="text-xs text-green-600">Meeting all 2025 milestones</p>
                    </div>
                  </div>
                </div>

                {/* Download Report Link */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#8A6DFF] hover:underline"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download 2024 Sustainability Report
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}