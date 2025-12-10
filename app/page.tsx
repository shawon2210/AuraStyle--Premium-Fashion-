"use client";
import { useEffect, useState, useRef } from 'react'
import products from '../demo_products.json'
import Hero from '../components/Hero'
import RainHero from '../components/RainHero'
import ProductCard from '@/components/ProductCardHome'
import Card3D from '../components/3DProductCard'
import Link from 'next/link'
import { ArrowRight, Sparkles, Leaf, Truck, RefreshCw, Shield, Star, TrendingUp, Clock, Gift, ShoppingBag, Instagram, Twitter, MessageCircle } from 'lucide-react'
import { useCart } from '@/hooks/useCart'

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})
  const { addItem, openMini } = useCart()
  const featuredProducts = products.slice(0, 8)
  const trendingProducts = products.slice(8, 12)

  useEffect(() => {
    setIsLoaded(true)
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => {
              const newSet = new Set(prev);
              newSet.add(entry.target.id);
              return newSet;
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [])

  // Mouse parallax for hero elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50', color: 'purple' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy', color: 'blue' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout', color: 'green' },
    { icon: Leaf, title: 'Sustainable', desc: 'Eco-friendly products', color: 'emerald' },
  ]

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support' },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute w-[600px] h-[600px] bg-gradient-to-br from-purple-200/40 to-pink-200/40 dark:from-purple-900/20 dark:to-pink-900/20 rounded-full blur-3xl"
          style={{ 
            top: '10%', 
            left: '-10%',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` 
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] bg-gradient-to-br from-blue-200/40 to-cyan-200/40 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-full blur-3xl"
          style={{ 
            bottom: '20%', 
            right: '-5%',
            transform: `translate(${-mousePos.x * 15}px, ${-mousePos.y * 15}px)` 
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] bg-gradient-to-br from-amber-200/30 to-orange-200/30 dark:from-amber-900/15 dark:to-orange-900/15 rounded-full blur-3xl"
          style={{ 
            top: '50%', 
            left: '30%',
            transform: `translate(${mousePos.x * 10}px, ${-mousePos.y * 10}px)` 
          }}
        />
      </div>

      <Hero />

      {/* Featured Products */}
      <section 
        id="featured"
        ref={(el) => { sectionRefs.current['featured'] = el; }}
        className="relative w-full py-10 sm:py-14 md:py-16 lg:py-20"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-8 sm:mb-10 lg:mb-14 transition-all duration-1000 ${visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-violet-600/10 dark:from-purple-500/20 dark:via-pink-500/20 dark:to-violet-500/20 border-2 border-purple-200 dark:border-purple-800/50 text-purple-700 dark:text-purple-300 px-5 py-2.5 rounded-full text-sm font-bold mb-6 shadow-lg backdrop-blur-sm hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-4 h-4 animate-pulse" strokeWidth={2.5} />
              <span className="tracking-wide">CURATED SELECTION</span>
              <Sparkles className="w-4 h-4 animate-pulse" strokeWidth={2.5} style={{ animationDelay: '0.5s' }} />
            </div>
            
            {/* Main Heading */}
            <h2 className="relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6 leading-tight">
              <span className="text-gray-900 dark:text-white">Featured </span>
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-violet-600 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">
                Products
              </span>
            </h2>
            
            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed px-4 font-medium">
              Discover our{' '}
              <span className="text-purple-600 dark:text-purple-400 font-semibold">handpicked selection</span>
              {' '}of premium fashion pieces
            </p>
            
            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-purple-400 dark:to-purple-600 rounded-full"></div>
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
              <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-purple-400 dark:to-purple-600 rounded-full"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {featuredProducts.map((product, idx) => (
              <div 
                key={product.id} 
                className={`transition-all duration-700 ${visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${200 + idx * 75}ms` }}
              >
                <ProductCard product={product as any} index={idx} />
              </div>
            ))}
          </div>

          <div className={`text-center mt-8 sm:mt-10 transition-all duration-700 delay-1000 ${visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link 
              href="/catalog"
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base hover:shadow-xl hover:shadow-gray-900/30 dark:hover:shadow-white/20 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-2">
                View All Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar (moved below Featured Products) */}
      <section 
        id="features"
        ref={(el) => { sectionRefs.current['features'] = el; }}
        className="relative w-full py-12 sm:py-16 lg:py-20"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 transition-all duration-1000 ${visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Free Shipping Card */}
            <div 
              className="group w-full rounded-2xl bg-[#673ab7] p-6 sm:p-7 transition-all duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_#2196f3] relative overflow-hidden"
              style={{ transitionDelay: '0ms' }}
            >
              <p className="text-white text-3xl sm:text-4xl font-black mb-2">Free</p>
              <p className="text-white text-base sm:text-lg font-bold mb-1">Shipping</p>
              <p className="text-white/80 text-sm">On orders over $50</p>
              <Truck className="group-hover:opacity-100 absolute right-[8%] top-[50%] translate-y-[-50%] opacity-20 transition-all group-hover:scale-110 duration-300 w-14 h-14 sm:w-16 sm:h-16 text-white" />
            </div>

            {/* Easy Returns Card */}
            <div 
              className="group w-full rounded-2xl bg-[rgb(41,49,79)] p-6 sm:p-7 transition-all duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_rgb(244,67,54)] relative overflow-hidden"
              style={{ transitionDelay: '100ms' }}
            >
              <p className="text-white text-3xl sm:text-4xl font-black mb-2">30</p>
              <p className="text-white text-base sm:text-lg font-bold mb-1">Easy Returns</p>
              <p className="text-white/80 text-sm">30-day return policy</p>
              <RefreshCw className="group-hover:opacity-100 absolute right-[8%] top-[50%] translate-y-[-50%] opacity-20 transition-all group-hover:scale-110 duration-300 w-14 h-14 sm:w-16 sm:h-16 text-white" />
            </div>

            {/* Secure Payment Card */}
            <div 
              className="group w-full rounded-2xl bg-[#10b981] p-6 sm:p-7 transition-all duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_#059669] relative overflow-hidden"
              style={{ transitionDelay: '200ms' }}
            >
              <p className="text-white text-3xl sm:text-4xl font-black mb-2">100%</p>
              <p className="text-white text-base sm:text-lg font-bold mb-1">Secure Payment</p>
              <p className="text-white/80 text-sm">SSL encrypted checkout</p>
              <Shield className="group-hover:opacity-100 absolute right-[8%] top-[50%] translate-y-[-50%] opacity-20 transition-all group-hover:scale-110 duration-300 w-14 h-14 sm:w-16 sm:h-16 text-white" />
            </div>

            {/* Sustainable Card */}
            <div 
              className="group w-full rounded-2xl bg-[#14b8a6] p-6 sm:p-7 transition-all duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_#0d9488] relative overflow-hidden"
              style={{ transitionDelay: '300ms' }}
            >
              <p className="text-white text-3xl sm:text-4xl font-black mb-2">Eco</p>
              <p className="text-white text-base sm:text-lg font-bold mb-1">Sustainable</p>
              <p className="text-white/80 text-sm">Eco-friendly products</p>
              <Leaf className="group-hover:opacity-100 absolute right-[8%] top-[50%] translate-y-[-50%] opacity-20 transition-all group-hover:scale-110 duration-300 w-14 h-14 sm:w-16 sm:h-16 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Rain Hero Section */}
      <RainHero />

      {/* Stats Section */}
      <section 
        id="stats"
        ref={(el) => { sectionRefs.current['stats'] = el; }}
        className="relative w-full py-10 sm:py-14 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-950"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className={`text-center transition-all duration-700 ${visibleSections.has('stats') ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section 
        id="categories"
        ref={(el) => { sectionRefs.current['categories'] = el; }}
        className="relative w-full bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950 py-10 sm:py-14 md:py-16 lg:py-20"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-8 sm:mb-10 transition-all duration-700 ${visibleSections.has('categories') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
              Shop by Category
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
              Explore our diverse collection tailored for every style
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {[
              { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80', href: '/women', count: '2,400+' },
              { name: 'Men', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80', href: '/men', count: '1,800+' },
              { name: 'Kids', image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80', href: '/kids', count: '1,200+' },
              { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600&q=80', href: '/accessories', count: '3,500+' },
            ].map((category, index) => (
              <Link
                key={category.name}
                href={category.href}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[3/4] sm:aspect-[4/5] transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/20 ${visibleSections.has('categories') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/30 group-hover:to-pink-600/30 transition-all duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5">
                  <span className="inline-block px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-[10px] sm:text-xs font-medium mb-1.5 group-hover:bg-white/30 transition-colors">
                    {category.count} items
                  </span>
                  <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-1.5 group-hover:translate-y-[-4px] transition-transform duration-300">{category.name}</h3>
                  <span className="inline-flex items-center gap-1.5 text-white/90 text-xs sm:text-sm font-medium group-hover:text-white transition-colors">
                    Shop Now
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </div>

                {/* Hover Ring Effect */}
                <div className="absolute inset-4 border-2 border-white/0 group-hover:border-white/30 rounded-2xl transition-all duration-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section 
        id="trending"
        ref={(el) => { sectionRefs.current['trending'] = el; }}
        className="relative w-full py-10 sm:py-14 overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8 sm:mb-10 transition-all duration-700 ${visibleSections.has('trending') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div>
              <div className="inline-flex items-center gap-1.5 text-orange-600 dark:text-orange-400 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Trending Now</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 dark:text-white">
                What&apos;s Hot Right Now
              </h2>
            </div>
            <Link 
              href="/catalog?sort=trending"
              className="group inline-flex items-center gap-1.5 text-purple-600 dark:text-purple-400 font-semibold text-sm hover:gap-2 transition-all"
            >
              View All Trending
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {trendingProducts.map((product, idx) => (
              <div 
                key={product.id} 
                className={`transition-all duration-700 ${visibleSections.has('trending') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${200 + idx * 100}ms` }}
              >
                <ProductCard product={product as any} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Premium Cards Section */}
      <section 
        id="premium-picks"
        ref={(el) => { sectionRefs.current['premium-picks'] = el; }}
        className="relative w-full py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 overflow-hidden"
      >
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Purple gradient blob - top right */}
          <div className="absolute -top-64 -right-64 w-96 h-96 bg-gradient-to-br from-purple-400/40 via-purple-300/30 to-transparent dark:from-purple-600/30 dark:via-purple-500/20 dark:to-transparent rounded-full blur-3xl animate-pulse" />
          
          {/* Pink gradient blob - bottom left */}
          <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-gradient-to-tr from-pink-400/40 via-rose-300/30 to-transparent dark:from-pink-600/30 dark:via-rose-500/20 dark:to-transparent rounded-full blur-3xl animate-pulse" />
          
          {/* Cyan accent - top left */}
          <div className="absolute -top-40 -left-40 w-72 h-72 bg-cyan-300/20 dark:bg-cyan-600/10 rounded-full blur-3xl" />
          
          {/* Indigo accent - bottom right */}
          <div className="absolute -bottom-40 -right-32 w-80 h-80 bg-indigo-300/20 dark:bg-indigo-600/10 rounded-full blur-3xl" />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]" />
        </div>

        {/* Main Content Container - matching other sections */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className={`text-center mb-14 sm:mb-16 md:mb-20 transition-all duration-1000 ${visibleSections.has('premium-picks') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-200/80 via-pink-200/80 to-rose-200/80 dark:from-purple-900/60 dark:via-pink-900/60 dark:to-rose-900/60 text-purple-700 dark:text-purple-200 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold mb-5 backdrop-blur-sm border border-purple-300/40 dark:border-purple-700/40 shadow-lg">
              <Star className="w-4 h-4 sm:w-5 sm:h-5" />
              Premium Selection
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 dark:from-purple-300 dark:via-pink-300 dark:to-rose-300 bg-clip-text text-transparent mb-4 leading-tight">
              Curated 3D Collection
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto font-medium leading-relaxed">
              Explore our hand-picked premium pieces with interactive 3D visualization and immersive shopping experience
            </p>
          </div>

          {/* 3D Cards Grid */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {products.slice(0, 4).map((product, idx) => (
              <div
                key={product.id}
                className={`transition-all duration-700 ${visibleSections.has('premium-picks') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${300 + idx * 150}ms` }}
              >
                {/* Premium 3D Card with Tooltip */}
                <div 
                  className="parent group relative"
                  style={{ width: '100%', maxWidth: '300px', height: '380px', perspective: '1200px', margin: '0 auto' }}
                >
                  <div 
                    className="card relative w-full h-full rounded-[45px] transition-all duration-700 ease-out overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, rgb(106, 90, 205) 0%, rgb(147, 112, 219) 100%)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 20px 25px -5px rgba(106, 90, 205, 0.2), 0 10px 15px -3px rgba(147, 112, 219, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                      transform: 'rotateX(0deg) rotateY(0deg)',
                    }}
                    onMouseEnter={(e) => {
                      const target = e.currentTarget as HTMLElement;
                      target.style.transform = 'rotate3d(1, -1, 0, 25deg)';
                      target.style.boxShadow = '0 30px 60px -10px rgba(106, 90, 205, 0.4), 0 15px 30px -5px rgba(147, 112, 219, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      const target = e.currentTarget as HTMLElement;
                      target.style.transform = 'rotateX(0deg) rotateY(0deg)';
                      target.style.boxShadow = '0 20px 25px -5px rgba(106, 90, 205, 0.2), 0 10px 15px -3px rgba(147, 112, 219, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)';
                    }}
                  >
                    {/* Glass Overlay */}
                    <div 
                      className="glass absolute rounded-[45px] border transition-all duration-700"
                      style={{
                        inset: '12px',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)',
                        WebkitBackdropFilter: 'blur(10px)',
                        backdropFilter: 'blur(10px)',
                        transform: 'translate3d(0px, 0px, 35px)',
                        borderTopLeftRadius: '100%',
                        borderRight: '1px solid rgba(255, 255, 255, 0.4)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
                      }}
                    />

                    {/* Logo Circles - Left Side */}
                    <div 
                      className="logo absolute left-0 top-0"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {[
                        { num: 1, width: 160, delay: 0, zIndex: 25 },
                        { num: 2, width: 130, delay: 0.25, zIndex: 45 },
                        { num: 3, width: 100, delay: 0.5, zIndex: 65 },
                        { num: 4, width: 70, delay: 0.75, zIndex: 85 },
                      ].map((circle) => (
                        <span
                          key={circle.num}
                          className="circle absolute rounded-full transition-all duration-700 ease-out"
                          style={{
                            aspectRatio: '1',
                            width: circle.width,
                            top: 12 + (circle.num - 1) * 6,
                            left: 12 + (circle.num - 1) * 6,
                            background: `linear-gradient(135deg, rgba(147, 112, 219, ${0.4 - circle.num * 0.05}) 0%, rgba(168, 120, 255, ${0.25 - circle.num * 0.04}) 100%)`,
                            boxShadow: `0 ${8 + circle.num * 2}px ${15 + circle.num * 2}px rgba(106, 90, 205, ${0.2 - circle.num * 0.03})`,
                            transform: `translate3d(0, 0, ${30 + (circle.num - 1) * 20}px)`,
                            transitionDelay: `${circle.delay}s`,
                          }}
                        />
                      ))}
                      {/* Center SVG Circle */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          const cartItem = {
                            id: product.id,
                            name: product.name,
                            price: typeof product.price === 'object' ? product.price.sale || product.price.regular : product.price,
                            image: product.colors?.[0]?.images?.[0],
                            quantity: 1,
                            category: product.category
                          };
                          addItem(cartItem as any);
                          openMini();
                        }}
                        className="circle absolute rounded-full flex items-center justify-center transition-all duration-700 ease-out hover:scale-125 active:scale-90 cursor-pointer shadow-lg"
                        style={{
                          aspectRatio: '1',
                          width: 45,
                          top: 23,
                          left: 23,
                          background: 'linear-gradient(135deg, rgba(160, 120, 230, 0.9) 0%, rgba(147, 112, 219, 0.8) 100%)',
                          boxShadow: '0 8px 20px rgba(106, 90, 205, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
                          transform: 'translate3d(0, 0, 120px)',
                          transitionDelay: '1s',
                          border: '2px solid rgba(255, 255, 255, 0.2)',
                          padding: 0,
                        }}
                        title="Add to Cart"
                      >
                        <ShoppingBag className="w-5 h-5 text-white drop-shadow-lg" />
                      </button>
                    </div>

                    {/* Product Image */}
                    <div 
                      className="absolute top-0 left-0 right-0 h-40 sm:h-48 flex items-center justify-center overflow-hidden"
                      style={{
                        transform: 'translate3d(0, 0, 31px)',
                        background: 'linear-gradient(135deg, rgba(106, 90, 205, 0.1), rgba(147, 112, 219, 0.1))',
                      }}
                    >
                      <img 
                        src={product.colors?.[0]?.images?.[0] || 'https://via.placeholder.com/400x500?text=Product'} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div 
                      className="content absolute px-5 sm:px-6 top-40 sm:top-48 w-full"
                      style={{
                        transform: 'translate3d(0, 0, 31px)',
                      }}
                    >
                      <span 
                        className="title block font-black text-base sm:text-lg line-clamp-2"
                        style={{ color: '#3c2f80' }}
                      >
                        {product.name}
                      </span>
                      <span 
                        className="text block text-xs sm:text-sm mt-2.5 line-clamp-2"
                        style={{ color: 'rgba(60, 47, 128, 0.8)' }}
                      >
                        {product.category}
                      </span>
                      <span 
                        className="block font-bold text-base sm:text-lg mt-2.5"
                        style={{ color: '#3c2f80' }}
                      >
                        {typeof product.price === 'object' 
                          ? `${product.price.currency}${product.price.sale || product.price.regular}`
                          : `$${product.price}`
                        }
                      </span>
                    </div>

                    {/* Bottom Section */}
                    <div 
                      className="bottom absolute inset-x-0 bottom-0 px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between bg-gradient-to-r from-purple-900/30 via-transparent to-purple-900/20"
                      style={{
                        transform: 'translate3d(0, 0, 31px)',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      {/* Left Section: Social Buttons */}
                      <div 
                        className="flex items-center gap-2.5 transition-all duration-300"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        {/* Social Buttons - Horizontal */}
                        <div 
                          className="social-buttons-container flex gap-1.5 transition-all duration-300"
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                        {/* Instagram Button */}
                        <button 
                          onClick={() => window.open('https://instagram.com', '_blank')}
                          className="social-button w-7 h-7 rounded-full bg-white flex items-center justify-center border-none transition-all duration-300 ease-in-out active:scale-90 cursor-pointer hover:shadow-md"
                          style={{
                            aspectRatio: '1',
                            padding: '4px',
                            boxShadow: 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px',
                            transitionDelay: '0.3s',
                          }}
                          onMouseEnter={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1.1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.25) 0px 8px 8px -2px';
                            target.style.background = '#3c2f80';
                          }}
                          onMouseLeave={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px';
                            target.style.background = 'rgba(255, 255, 255, 0.95)';
                          }}
                          title="Follow on Instagram"
                        >
                          <Instagram className="w-3.5 h-3.5 text-purple-900 hover:text-white transition-colors" />
                        </button>

                        {/* Twitter Button */}
                        <button 
                          onClick={() => window.open('https://twitter.com', '_blank')}
                          className="social-button w-7 h-7 rounded-full bg-white flex items-center justify-center border-none transition-all duration-300 ease-in-out active:scale-90 cursor-pointer hover:shadow-md"
                          style={{
                            aspectRatio: '1',
                            padding: '4px',
                            boxShadow: 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px',
                            transitionDelay: '0.5s',
                          }}
                          onMouseEnter={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1.1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.25) 0px 8px 8px -2px';
                            target.style.background = '#3c2f80';
                          }}
                          onMouseLeave={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px';
                            target.style.background = 'rgba(255, 255, 255, 0.95)';
                          }}
                          title="Follow on Twitter"
                        >
                          <Twitter className="w-3.5 h-3.5 text-purple-900 hover:text-white transition-colors" />
                        </button>

                        {/* Message Button */}
                        <button 
                          onClick={() => alert('Message feature coming soon!')}
                          className="social-button w-7 h-7 rounded-full bg-white flex items-center justify-center border-none transition-all duration-300 ease-in-out active:scale-90 cursor-pointer hover:shadow-md"
                          style={{
                            aspectRatio: '1',
                            padding: '4px',
                            boxShadow: 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px',
                            transitionDelay: '0.7s',
                          }}
                          onMouseEnter={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1.1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.25) 0px 8px 8px -2px';
                            target.style.background = '#3c2f80';
                          }}
                          onMouseLeave={(e) => {
                            const target = e.currentTarget as HTMLElement;
                            target.style.transform = 'scale(1)';
                            target.style.boxShadow = 'rgba(30, 30, 60, 0.3) 0px 6px 4px -3px';
                            target.style.background = 'rgba(255, 255, 255, 0.95)';
                          }}
                          title="Send Message"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-purple-900 hover:text-white transition-colors" />
                        </button>
                        </div>
                      </div>

                      {/* Explore Button - Right */}
                      <Link 
                        href={`/product/${product.id}`}
                        className="text-xs sm:text-sm font-bold border-none bg-none cursor-pointer transition-all duration-300 flex items-center gap-1 whitespace-nowrap group hover:gap-2"
                        style={{ color: '#3c2f80' }}
                        title="Explore Product"
                      >
                        Explore
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" style={{ color: '#3c2f80', strokeWidth: 2.5 }} />
                      </Link>
                    </div>
                  </div>

                  {/* Product Tooltip - Hover Information */}
                  <div className="absolute pointer-events-none block w-[160%] -top-44 left-1/2 -translate-x-1/2 z-10">
                    <div className="flex flex-col items-center opacity-0 transition-all ease-out duration-400 translate-y-3 group-hover:opacity-100 group-hover:-translate-y-3">
                      <div className="flex flex-col justify-start w-full bg-gradient-to-br from-purple-900 via-purple-900 to-purple-950 rounded-xl p-4 drop-shadow-xl border border-purple-700/70 min-w-max shadow-2xl">
                        {/* Header - Product Name */}
                        <span className="text-sm font-bold text-purple-100 mb-3 truncate max-w-xs leading-snug">{product.name}</span>
                        
                        {/* Price and Stock Row */}
                        <div className="flex items-center justify-between gap-5 mb-3.5 opacity-0 translate-y-1 transition-all ease-out delay-150 duration-400 group-hover:opacity-100 group-hover:translate-y-0">
                          <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wide">Price</span>
                            <span className="text-lg font-bold text-white leading-tight">
                              {typeof product.price === 'object' 
                                ? `${product.price.currency}${product.price.sale || product.price.regular}`
                                : `$${product.price}`
                              }
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-emerald-500/20 px-2.5 py-1.5 rounded-md flex-shrink-0 border border-emerald-400/30">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 fill-emerald-400">
                              <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.53 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v5.69a.75.75 0 0 0 1.5 0v-5.69l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">In Stock</span>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="border-b border-purple-700/50 my-2.5" />

                        {/* Category and Colors Row */}
                        <div className="flex items-center justify-between gap-5 opacity-0 translate-y-1 transition-all ease-out delay-300 duration-400 group-hover:opacity-100 group-hover:translate-y-0">
                          <div className="flex flex-col gap-1 min-w-fit">
                            <span className="text-xs font-semibold text-purple-400 uppercase tracking-wide">Category</span>
                            <span className="text-sm text-purple-200 font-medium truncate">{product.category}</span>
                          </div>
                          <div className="flex flex-col gap-1 text-right min-w-fit">
                            <span className="text-xs font-semibold text-purple-400 uppercase tracking-wide">Colors</span>
                            <span className="text-sm text-purple-200 font-bold">{product.colors?.length || 0}</span>
                          </div>
                        </div>
                      </div>

                      {/* Tooltip Arrow */}
                      <div className="h-0 w-fit border-x-[0.7em] border-t-[0.55em] border-transparent border-t-purple-950 -mt-0.5 drop-shadow-lg" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className={`text-center mt-14 sm:mt-16 md:mt-20 transition-all duration-1000 delay-1000 ${visibleSections.has('premium-picks') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link
              href="/catalog"
              className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 dark:from-purple-500 dark:via-pink-500 dark:to-rose-500 text-white px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-4.5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg hover:shadow-2xl hover:shadow-purple-600/40 dark:hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border border-purple-400/50 dark:border-purple-400/30"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-700 to-rose-700 dark:from-purple-600 dark:via-pink-600 dark:to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-2">
                Explore All Premium Items
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter & CTA Section */}
      <section 
        id="cta"
        ref={(el) => { sectionRefs.current['cta'] = el; }}
        className="relative w-full overflow-hidden py-10 sm:py-14 md:py-16 lg:py-20"
      >
        {/* Rainbow Gradient Pattern Background */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(black 55%, transparent), linear-gradient(135deg, red, orange, yellow, lime, cyan, blue, indigo, deeppink)',
          backgroundSize: '100% 0.5%, contain'
        }} />
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40" />
        
        <div className={`relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${visibleSections.has('cta') ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-red-500/20 backdrop-blur-sm px-5 py-2.5 rounded-full text-gray-900 dark:text-white text-sm font-semibold mb-6 border border-gray-300/30 dark:border-white/10 animate-pulse-slow">
            <Gift className="w-4 h-4 animate-bounce" />
            Holiday Sale: Up to 40% Off
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-3 leading-tight animate-in fade-in-up duration-700">
            Discover Our Winter
            <span className="block mt-1 bg-gradient-to-r from-amber-600 via-red-600 to-amber-600 dark:from-amber-400 dark:via-red-400 dark:to-amber-400 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">Collection</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 dark:text-white/80 mb-6 max-w-xl mx-auto">
            Cozy layers, bold styles, and gifts for everyone on your list.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-in fade-in-up duration-700 delay-500">
            <Link
              href="/catalog?season=winter"
              className="group relative inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative group-hover:text-white transition-colors">Shop Winter Collection</span>
              <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1.5 transition-transform group-hover:text-white" />
            </Link>
            <Link
              href="/deals"
              className="inline-flex items-center gap-2 bg-gray-200 dark:bg-white/10 backdrop-blur-sm text-gray-900 dark:text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base border-2 border-gray-300 dark:border-white/30 hover:bg-gray-300 dark:hover:bg-white/20 hover:border-gray-400 dark:hover:border-white/50 hover:scale-105 transition-all duration-300"
            >
              View Gift Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}