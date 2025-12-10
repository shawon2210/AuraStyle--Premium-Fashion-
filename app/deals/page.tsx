'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { ChevronRight, Home, Sparkles, Clock, Zap, TrendingUp, ShoppingBag, Gift } from 'lucide-react'
import { Product } from '@/types'
import DealSection from '@/components/deals/DealSection'
import { isFlashSale, isNewOnOffer, isSustainablePick, isBestseller, hasStock } from '@/lib/dealUtils'
import products from '@/demo_products_enhanced.json'

export default function DealsPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [heroVisible, setHeroVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsLoaded(true)
    setTimeout(() => setHeroVisible(true), 100)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  const dealSections = useMemo(() => {
    const allProducts = products as unknown as Product[]
    
    // Filter products with stock
    const inStockProducts = allProducts.filter(hasStock)
    
    // Flash Sale Products (max 6, ends within 48 hours)
    const flashSaleProducts = inStockProducts
      .filter(isFlashSale)
      .sort((a, b) => {
        const discountA = a.price.sale ? ((a.price.regular - a.price.sale) / a.price.regular) * 100 : 0
        const discountB = b.price.sale ? ((b.price.regular - b.price.sale) / b.price.regular) * 100 : 0
        return discountB - discountA
      })
      .slice(0, 6)
    
    // New & On Offer (new arrivals with launch discount)
    const newOnOfferProducts = inStockProducts
      .filter(isNewOnOffer)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    
    // Sustainable Picks (eco-tagged items on sale)
    const sustainableProducts = inStockProducts
      .filter(isSustainablePick)
      .sort((a, b) => {
        const discountA = a.price.sale ? ((a.price.regular - a.price.sale) / a.price.regular) * 100 : 0
        const discountB = b.price.sale ? ((b.price.regular - b.price.sale) / b.price.regular) * 100 : 0
        return discountB - discountA
      })
    
    // Bestsellers on Discount (top 20 selling items, max 5)
    const bestsellerProducts = inStockProducts
      .filter(isBestseller)
      .sort((a, b) => (a.salesRank || 999) - (b.salesRank || 999))
      .slice(0, 5)
    
    // Featured Deals (editorial control)
    const featuredProducts = inStockProducts
      .filter(product => product.isFeaturedDeal)
    
    // Bundle & Save (products eligible for bundles)
    const bundleProducts = inStockProducts
      .filter(product => product.bundleEligible)
      .reduce((acc, product) => {
        const category = product.category
        if (!acc[category]) acc[category] = []
        acc[category].push(product)
        return acc
      }, {} as Record<string, Product[]>)
    
    return {
      flashSale: flashSaleProducts,
      newOnOffer: newOnOfferProducts,
      sustainable: sustainableProducts,
      bestsellers: bestsellerProducts,
      featured: featuredProducts,
      bundles: bundleProducts
    }
  }, [])

  const totalDeals = Object.values(dealSections).flat().length

  const dealStats = [
    { icon: Zap, value: dealSections.flashSale.length, label: 'Flash Sales', color: 'bg-red-500' },
    { icon: Sparkles, value: dealSections.newOnOffer.length, label: 'New Arrivals', color: 'bg-purple-500' },
    { icon: TrendingUp, value: dealSections.bestsellers.length, label: 'Bestsellers', color: 'bg-blue-500' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative bg-gradient-to-br from-red-600 via-red-500 to-orange-500 text-white py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Interactive gradient blob */}
          <div 
            className="absolute w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-3xl opacity-30 transition-all duration-1000 ease-out hidden sm:block"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
              left: `calc(${mousePosition.x}% - 192px)`,
              top: `calc(${mousePosition.y}% - 192px)`,
            }}
          />
          
          {/* Floating shapes */}
          <div className="absolute top-10 left-4 sm:left-10 w-12 sm:w-20 h-12 sm:h-20 bg-white/10 rounded-full animate-float-slow" />
          <div className="absolute top-1/3 right-4 sm:right-20 w-10 sm:w-16 h-10 sm:h-16 bg-yellow-300/20 rounded-lg rotate-45 animate-float" style={{ animationDelay: '-2s' }} />
          <div className="absolute bottom-20 left-1/4 w-8 sm:w-12 h-8 sm:h-12 bg-white/10 rounded-full animate-float-slow hidden sm:block" style={{ animationDelay: '-4s' }} />
          <div className="absolute top-20 right-1/3 w-6 sm:w-8 h-6 sm:h-8 bg-yellow-400/30 rounded animate-pulse-soft hidden sm:block" />
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Sale Badge */}
          <div 
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-4 sm:mb-6 transition-all duration-700 ${heroVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
          >
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-yellow-300 animate-pulse" />
            <span className="text-xs sm:text-sm font-medium">Limited Time Offers</span>
          </div>

          <h1 
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '100ms' }}
          >
            Exclusive{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-200 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
                Deals & Offers
              </span>
              {/* Decorative sparkles */}
              <Sparkles className="absolute -top-3 -right-4 sm:-top-4 sm:-right-6 w-4 h-4 sm:w-6 sm:h-6 text-yellow-300 animate-pulse" />
            </span>
          </h1>
          <p 
            className={`text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 md:mb-10 opacity-90 max-w-2xl mx-auto transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            Discover amazing savings on premium sustainable fashion
          </p>

          {/* Stats Row */}
          <div 
            className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8 transition-all duration-700 max-w-xl sm:max-w-none mx-auto ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {dealStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div 
                  key={stat.label}
                  className="flex items-center justify-center sm:justify-start gap-3 px-4 py-2.5 sm:py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
                    <p className="text-[10px] sm:text-xs opacity-80">{stat.label}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Total Deals Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-red-600 font-bold text-sm sm:text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer active:scale-95 ${heroVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {totalDeals}+ Active Deals
            <span className="text-lg sm:text-xl animate-bounce">🎉</span>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
              fill="#F9FAFB"
            />
          </svg>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav 
          className={`flex items-center space-x-2 text-sm transition-all duration-500 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
        >
          <a href="/" className="flex items-center gap-1 text-[#6C757D] hover:text-[#8A6DFF] transition-colors">
            <Home className="w-4 h-4" />
            <span>Home</span>
          </a>
          <ChevronRight className="w-4 h-4 text-[#6C757D]" />
          <span className="text-red-600 font-medium flex items-center gap-1">
            <Zap className="w-4 h-4" />
            Deals
          </span>
        </nav>
      </div>

      {/* Deal Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Flash Sale */}
        <DealSection
          title="Flash Sale"
          icon="🔥"
          products={dealSections.flashSale}
          viewAllLink="/deals?type=flash"
          maxItems={6}
          variant="urgent"
        />

        {/* New & On Offer */}
        <DealSection
          title="New & On Offer"
          icon="✨"
          products={dealSections.newOnOffer}
          viewAllLink="/deals?type=new"
          variant="featured"
        />

        {/* Sustainable Picks */}
        <DealSection
          title="Sustainable Picks"
          icon="🌿"
          products={dealSections.sustainable}
          viewAllLink="/deals?type=sustainable"
          variant="eco"
        />

        {/* Bestsellers on Discount */}
        <DealSection
          title="Bestsellers on Discount"
          icon="🔝"
          products={dealSections.bestsellers}
          viewAllLink="/deals?type=bestsellers"
          maxItems={5}
          variant="popular"
        />

        {/* Featured Deals */}
        {dealSections.featured.length > 0 && (
          <DealSection
            title="Featured Deals"
            icon="⭐"
            products={dealSections.featured}
            viewAllLink="/deals?type=featured"
            variant="featured"
          />
        )}

        {/* Bundle & Save */}
        {Object.keys(dealSections.bundles).length > 0 && (
          <BundleSection bundles={dealSections.bundles} />
        )}

        {/* Empty State */}
        {totalDeals === 0 && (
          <EmptyDealsState />
        )}
      </div>
    </div>
  )
}

// Bundle Section Component
function BundleSection({ bundles }: { bundles: Record<string, Product[]> }) {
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

  return (
    <section ref={sectionRef} className="mb-16">
      <div 
        className={`flex items-center gap-3 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Gift className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A]">Bundle & Save</h2>
          <p className="text-sm text-[#6C757D]">Buy more, save more on curated collections</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(bundles).map(([category, categoryProducts], index) => (
          <div 
            key={category} 
            className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${200 + index * 100}ms` }}
          >
            {/* Header gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#1A1A1A] capitalize">
                  {category} Bundle
                </h3>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                  15% OFF
                </span>
              </div>
              <p className="text-[#6C757D] mb-6">
                Buy 2+ items from this collection
              </p>

              {/* Product grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {categoryProducts.slice(0, 4).map((product, idx) => (
                  <div 
                    key={product.id} 
                    className="relative aspect-square rounded-xl overflow-hidden group/item"
                  >
                    <img
                      src={product.colors[0].images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover/item:bg-black/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-purple-500/25">
                <ShoppingBag className="w-5 h-5" />
                Shop {category} Bundle
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Empty State Component
function EmptyDealsState() {
  return (
    <div className="text-center py-20">
      <div className="relative inline-block mb-6">
        <div className="text-8xl animate-bounce">🛍️</div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">No deals available right now</h2>
      <p className="text-lg text-[#6C757D] mb-8 max-w-md mx-auto">
        Check back soon for amazing offers on premium sustainable fashion
      </p>
      <a 
        href="/"
        className="inline-flex items-center gap-2 bg-[#8A6DFF] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#7C61E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8A6DFF]/25"
      >
        <ShoppingBag className="w-5 h-5" />
        Shop All Products
      </a>
    </div>
  )
}