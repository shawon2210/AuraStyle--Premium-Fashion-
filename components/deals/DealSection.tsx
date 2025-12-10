'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Product } from '@/types'
import ProductCard from '@/components/ProductCard'
import { ArrowRight, Clock, Flame, Leaf, TrendingUp, Star, Sparkles } from 'lucide-react'

interface DealSectionProps {
  title: string
  products: Product[]
  icon?: string
  viewAllLink?: string
  maxItems?: number
  variant?: 'default' | 'urgent' | 'featured' | 'eco' | 'popular'
}

const variantStyles = {
  default: {
    badge: 'bg-gray-100 text-gray-700',
    accent: 'text-[#8A6DFF]',
    icon: Sparkles,
    gradient: 'from-gray-500 to-gray-600',
  },
  urgent: {
    badge: 'bg-red-100 text-red-700',
    accent: 'text-red-600',
    icon: Flame,
    gradient: 'from-red-500 to-orange-500',
  },
  featured: {
    badge: 'bg-purple-100 text-purple-700',
    accent: 'text-purple-600',
    icon: Star,
    gradient: 'from-purple-500 to-pink-500',
  },
  eco: {
    badge: 'bg-green-100 text-green-700',
    accent: 'text-green-600',
    icon: Leaf,
    gradient: 'from-green-500 to-teal-500',
  },
  popular: {
    badge: 'bg-blue-100 text-blue-700',
    accent: 'text-blue-600',
    icon: TrendingUp,
    gradient: 'from-blue-500 to-cyan-500',
  },
}

export default function DealSection({ 
  title, 
  products, 
  icon, 
  viewAllLink, 
  maxItems = 6,
  variant = 'default'
}: DealSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  if (products.length === 0) return null

  const displayProducts = products.slice(0, maxItems)
  const style = variantStyles[variant]
  const IconComponent = style.icon

  return (
    <section ref={sectionRef} className="mb-16">
      {/* Section Header */}
      <div 
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <div className="flex items-center gap-4">
          {/* Icon Container */}
          <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-lg`}>
            {icon && <span className="text-2xl">{icon}</span>}
            {/* Animated ring */}
            {variant === 'urgent' && (
              <div className="absolute inset-0 rounded-2xl border-2 border-red-400 animate-ping opacity-30" />
            )}
          </div>
          
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] flex items-center gap-2">
              {title}
              {variant === 'urgent' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-semibold animate-pulse">
                  <Clock className="w-3 h-3" />
                  Limited Time
                </span>
              )}
            </h2>
            <p className="text-sm text-[#6C757D] mt-1">
              {products.length} product{products.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>

        {viewAllLink && products.length > maxItems && (
          <Link 
            href={viewAllLink}
            className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full ${style.badge} font-medium text-sm hover:shadow-md transition-all duration-300`}
          >
            View All ({products.length})
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.map((product, index) => (
          <div 
            key={product.id}
            className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${150 + index * 75}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* View All Button (Mobile) */}
      {viewAllLink && products.length > maxItems && (
        <div 
          className={`mt-8 text-center sm:hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <Link 
            href={viewAllLink}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${style.gradient} text-white font-semibold hover:shadow-lg transition-all duration-300`}
          >
            View All {title}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  )
}