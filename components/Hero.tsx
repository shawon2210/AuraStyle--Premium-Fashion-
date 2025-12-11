'use client'

import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles, ChevronDown, Star, Gift, Leaf } from 'lucide-react'
import HeroCTAButton from './HeroCTAButton'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setIsLoaded(true)
    
    // Ensure video plays
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log('Video autoplay failed:', error)
      })
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] overflow-hidden"
    >
      {/* Animated Pattern Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundColor: '#000',
          backgroundImage: `radial-gradient(circle at 50% 50%, transparent 1.5px, #000 0 7px, transparent 7px),
            radial-gradient(circle at 50% 50%, transparent 1.5px, #000 0 7px, transparent 7px),
            radial-gradient(circle at 50% 50%, #f00, transparent 60%),
            radial-gradient(circle at 50% 50%, #ff0, transparent 60%),
            radial-gradient(circle at 50% 50%, #0f0, transparent 60%),
            radial-gradient(ellipse at 50% 50%, #00f, transparent 60%)`,
          backgroundSize: `12px 20.7846097px, 12px 20.7846097px, 200% 200%, 200% 200%, 200% 200%, 200% 20.7846097px`,
          backgroundPosition: `0px 0px, 6px 10.39230485px, 800% 400%, 1000% -400%, -1200% -600%, 400% 41.5692194px`,
          animation: 'heroWave 40s linear infinite, heroHueRotate 6s linear infinite',
        }}
      />

      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Interactive gradient that follows mouse */}
      <div 
        className="absolute inset-0 opacity-40 transition-opacity duration-1000 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,255,255,0.15), transparent 50%)`
        }}
      />

      <style jsx>{`
        @keyframes heroHueRotate {
          0% {
            filter: hue-rotate(0deg);
          }
          100% {
            filter: hue-rotate(360deg);
          }
        }

        @keyframes heroWave {
          0% {
            background-position: 0px 0px, 6px 10.39230485px, 800% 400%, 1000% -400%, -1200% -600%, 400% 41.5692194px;
          }
          100% {
            background-position: 0px 0px, 6px 10.39230485px, 0% 0%, 0% 0%, 0% 0%, 0% 0%;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-200%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>

      {/* Vibrant decorative glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/30 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-500/30 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Video Frame */}
          <div className={`relative transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-8 scale-95'}`}>
            <div className="relative w-full">
              {/* Neon glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl lg:rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" style={{ animationDuration: '3s' }} />
              <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl border-2 lg:border-4 border-white/20 backdrop-blur-sm bg-black/50 group">
                <div className="aspect-video relative overflow-hidden bg-black will-change-transform">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover object-center will-change-transform"
                    playsInline
                    muted
                    loop
                    autoPlay
                    preload="auto"
                    poster="https://images.pexels.com/videos/3917743/free-video-3917743.jpg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
                    style={{
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden',
                      perspective: '1000px'
                    }}
                  >
                    <source src="https://www.pexels.com/download/video/3917743/" type="video/mp4" />
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 lg:top-4 lg:left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full shadow-md z-10">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="text-xs font-bold tracking-wider uppercase">Live</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 bg-white/10 border-2 border-white/30 rounded-xl lg:rounded-2xl shadow-2xl p-3 lg:p-4 backdrop-blur-xl animate-float-slow">
                <p className="text-xs lg:text-sm font-bold text-white drop-shadow-lg">Live Shopping</p>
                <p className="text-[10px] lg:text-xs text-white/80 mt-0.5">Exclusive drops & deals</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className={`max-w-3xl transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge with shine effect */}
            <div className="relative inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full mb-6 shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)] transition-all duration-300 hover:scale-105 border border-white/30">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="drop-shadow-lg">New Collection 2025</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-200%] animate-shimmer rounded-full" />
            </div>

            {/* Headline with stagger animation */}
            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mb-5 sm:mb-6 transition-all duration-700 delay-150 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <span className="block">Discover Fashion</span>
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent bg-[size:200%_auto] animate-gradient-x drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
                That Defines You
              </span>
            </h1>

            {/* Subheadline */}
            <p className={`text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl transition-all duration-700 delay-300 drop-shadow-lg ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Premium quality meets sustainable style. Shop the latest collection with
              <span className="text-cyan-300 font-bold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"> free shipping</span> on all orders over $50.
            </p>

            {/* CTA Buttons with hover effects */}
            <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10 transition-all duration-700 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Link 
                href="/catalog" 
                className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 hover:from-cyan-400 hover:via-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:shadow-[0_0_60px_rgba(168,85,247,0.9)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 overflow-hidden active:scale-95 border-2 border-white/30"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                <span className="relative z-10 drop-shadow-lg">Shop Now</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link 
                href="/categories" 
                className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl border-2 border-white/30 hover:border-white/50 backdrop-blur-xl transition-all duration-300 font-bold text-base sm:text-lg shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transform hover:-translate-y-1 hover:scale-105 active:scale-95"
              >
                <span className="drop-shadow-lg">View Collections</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Custom animated CTA (Hero) */}
            <div className="mt-2">
              <HeroCTAButton />
            </div>

            {/* Trust indicators with micro-animations */}
            <div className={`flex flex-wrap items-center justify-center sm:justify-start gap-x-6 sm:gap-x-8 gap-y-4 transition-all duration-700 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {[
                { icon: '✓', text: 'Free Shipping' },
                { icon: '✓', text: 'Easy Returns' },
                { icon: '✓', text: 'Secure Checkout' },
              ].map((item, i) => (
                <div 
                  key={item.text}
                  className="flex items-center gap-2 text-sm sm:text-base font-semibold text-white group cursor-default"
                  style={{ animationDelay: `${0.8 + i * 0.1}s` }}
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white flex items-center justify-center text-xs font-bold shadow-[0_0_20px_rgba(52,211,153,0.6)] group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(52,211,153,0.9)] transition-all duration-300">
                    {item.icon}
                  </span>
                  <span className="drop-shadow-lg group-hover:text-cyan-200 transition-colors duration-300">{item.text}</span>
                </div>
              ))}
            </div>
          </div>


        </div>

        {/* Interactive Hover Cards Section */}
        <div className={`relative z-20 mt-16 lg:mt-24 pb-8 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Section Header */}
          <div className="text-center mb-10 lg:mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mb-3">
              Shop By Collection
            </h3>
            <p className="text-sm sm:text-base text-white/80 drop-shadow-lg">Discover curated styles for every occasion</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 px-4 sm:px-0">
            {/* Card 1 - Women's Collection */}
            <Link 
              href="/women"
              className="group relative overflow-hidden w-full max-w-[280px] mx-auto h-[340px] rounded-[28px] cursor-pointer bg-gradient-to-br from-cyan-500/60 via-cyan-600/60 to-blue-600/60 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(6,182,212,0.35)] hover:shadow-[0_12px_48px_rgba(6,182,212,0.5)] transition-all duration-400 ease-out hover:scale-[1.02] will-change-transform"
              style={{ transitionDelay: '0ms' }}
            >
              {/* Top expanding circle */}
              <div className="absolute -top-32 -left-16 w-32 h-44 rounded-full bg-cyan-400/70 backdrop-blur-sm transition-all duration-400 ease-out group-hover:-top-20 group-hover:-left-16 group-hover:w-[140%] group-hover:h-[140%] will-change-transform" />
              
              {/* Bottom expanding reveal */}
              <div className="absolute -bottom-32 -right-16 w-36 h-44 rounded-full bg-blue-500/70 backdrop-blur-md transition-all duration-400 ease-out group-hover:right-0 group-hover:bottom-0 group-hover:rounded-b-[28px] group-hover:rounded-t-none group-hover:w-full group-hover:h-full group-hover:bg-gradient-to-br group-hover:from-cyan-500/95 group-hover:to-blue-600/95 will-change-transform" />
              
              {/* Default state content */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                <Sparkles className="w-12 h-12 mb-4 text-white drop-shadow-xl" />
                <span className="text-3xl font-black uppercase text-white drop-shadow-xl tracking-wider">Women</span>
                <span className="text-sm font-semibold text-white/90 mt-2 drop-shadow-lg">New Arrivals</span>
              </div>
              
              {/* Hover state content */}
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                <Sparkles className="w-12 h-12 mb-3 text-white drop-shadow-lg" />
                <p className="font-black text-2xl text-white mb-2 drop-shadow-lg leading-tight">Women's Collection</p>
                <p className="text-xs font-semibold text-white/90 mb-3 drop-shadow-md">500+ Premium Items</p>
                
                {/* Categories List */}
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Dresses</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Tops</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Bottoms</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Outerwear</span>
                </div>
                
                <p className="text-xs font-medium text-white/95 mb-3 drop-shadow-md">✨ New arrivals weekly</p>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 pointer-events-auto">
                  <span className="text-xs font-bold text-white">Explore Collection</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </Link>

            {/* Card 2 - Men's Collection */}
            <Link 
              href="/men"
              className="group relative overflow-hidden w-full max-w-[280px] mx-auto h-[340px] rounded-[28px] cursor-pointer bg-gradient-to-br from-purple-500/60 via-purple-600/60 to-pink-600/60 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(168,85,247,0.35)] hover:shadow-[0_12px_48px_rgba(168,85,247,0.5)] transition-all duration-400 ease-out hover:scale-[1.02] will-change-transform"
              style={{ transitionDelay: '100ms' }}
            >
              <div className="absolute -top-32 -left-16 w-32 h-44 rounded-full bg-purple-400/70 backdrop-blur-sm transition-all duration-400 ease-out group-hover:-top-20 group-hover:-left-16 group-hover:w-[140%] group-hover:h-[140%] will-change-transform" />
              
              <div className="absolute -bottom-32 -right-16 w-36 h-44 rounded-full bg-pink-500/70 backdrop-blur-md transition-all duration-400 ease-out group-hover:right-0 group-hover:bottom-0 group-hover:rounded-b-[28px] group-hover:rounded-t-none group-hover:w-full group-hover:h-full group-hover:bg-gradient-to-br group-hover:from-purple-500/95 group-hover:to-pink-600/95 will-change-transform" />
              
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                <Star className="w-12 h-12 mb-4 text-white drop-shadow-xl" />
                <span className="text-3xl font-black uppercase text-white drop-shadow-xl tracking-wider">Men</span>
                <span className="text-sm font-semibold text-white/90 mt-2 drop-shadow-lg">Trending</span>
              </div>
              
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                <Star className="w-12 h-12 mb-3 text-white drop-shadow-lg" />
                <p className="font-black text-2xl text-white mb-2 drop-shadow-lg leading-tight">Men's Collection</p>
                <p className="text-xs font-semibold text-white/90 mb-3 drop-shadow-md">400+ Style Essentials</p>
                
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Shirts</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Jackets</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Pants</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Accessories</span>
                </div>
                
                <p className="text-xs font-medium text-white/95 mb-3 drop-shadow-md">🔥 Top-rated by customers</p>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 pointer-events-auto">
                  <span className="text-xs font-bold text-white">Shop Now</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </Link>

            {/* Card 3 - Flash Deals */}
            <Link 
              href="/deals"
              className="group relative overflow-hidden w-full max-w-[280px] mx-auto h-[340px] rounded-[28px] cursor-pointer bg-gradient-to-br from-orange-500/60 via-orange-600/60 to-red-600/60 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(249,115,22,0.35)] hover:shadow-[0_12px_48px_rgba(249,115,22,0.5)] transition-all duration-400 ease-out hover:scale-[1.02] will-change-transform"
              style={{ transitionDelay: '200ms' }}
            >
              <div className="absolute -top-32 -left-16 w-32 h-44 rounded-full bg-orange-400/70 backdrop-blur-sm transition-all duration-400 ease-out group-hover:-top-20 group-hover:-left-16 group-hover:w-[140%] group-hover:h-[140%] will-change-transform" />
              
              <div className="absolute -bottom-32 -right-16 w-36 h-44 rounded-full bg-red-500/70 backdrop-blur-md transition-all duration-400 ease-out group-hover:right-0 group-hover:bottom-0 group-hover:rounded-b-[28px] group-hover:rounded-t-none group-hover:w-full group-hover:h-full group-hover:bg-gradient-to-br group-hover:from-orange-500/95 group-hover:to-red-600/95 will-change-transform" />
              
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                <Gift className="w-12 h-12 mb-4 text-white drop-shadow-xl animate-pulse" />
                <span className="text-3xl font-black uppercase text-white drop-shadow-xl tracking-wider">Sale</span>
                <span className="text-sm font-semibold text-white/90 mt-2 drop-shadow-lg">Up to 50% OFF</span>
              </div>
              
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                <Gift className="w-12 h-12 mb-3 text-white drop-shadow-lg animate-pulse" />
                <p className="font-black text-2xl text-white mb-2 drop-shadow-lg leading-tight">Flash Deals</p>
                <p className="text-xs font-semibold text-white/90 mb-3 drop-shadow-md">Save 30-50% Today!</p>
                
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Limited Time</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">All Categories</span>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 mb-3 border border-white/30">
                  <p className="text-xs font-bold text-white mb-1">Featured Deals:</p>
                  <p className="text-[10px] font-medium text-white/90">Midnight Silk Dress - $89</p>
                  <p className="text-[10px] font-medium text-white/90">Classic Trench Coat - $149</p>
                </div>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 pointer-events-auto">
                  <span className="text-xs font-bold text-white">Grab Deals</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </Link>

            {/* Card 4 - Sustainable Collection */}
            <Link 
              href="/sustainable-collection"
              className="group relative overflow-hidden w-full max-w-[280px] mx-auto h-[340px] rounded-[28px] cursor-pointer bg-gradient-to-br from-emerald-500/60 via-emerald-600/60 to-teal-600/60 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(16,185,129,0.35)] hover:shadow-[0_12px_48px_rgba(16,185,129,0.5)] transition-all duration-400 ease-out hover:scale-[1.02] will-change-transform"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="absolute -top-32 -left-16 w-32 h-44 rounded-full bg-emerald-400/70 backdrop-blur-sm transition-all duration-400 ease-out group-hover:-top-20 group-hover:-left-16 group-hover:w-[140%] group-hover:h-[140%] will-change-transform" />
              
              <div className="absolute -bottom-32 -right-16 w-36 h-44 rounded-full bg-teal-500/70 backdrop-blur-md transition-all duration-400 ease-out group-hover:right-0 group-hover:bottom-0 group-hover:rounded-b-[28px] group-hover:rounded-t-none group-hover:w-full group-hover:h-full group-hover:bg-gradient-to-br group-hover:from-emerald-500/95 group-hover:to-teal-600/95 will-change-transform" />
              
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                <Leaf className="w-12 h-12 mb-4 text-white drop-shadow-xl" />
                <span className="text-3xl font-black uppercase text-white drop-shadow-xl tracking-wider">Eco</span>
                <span className="text-sm font-semibold text-white/90 mt-2 drop-shadow-lg">Sustainable</span>
              </div>
              
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                <Leaf className="w-12 h-12 mb-3 text-white drop-shadow-lg" />
                <p className="font-black text-2xl text-white mb-2 drop-shadow-lg leading-tight">Sustainable</p>
                <p className="text-xs font-semibold text-white/90 mb-3 drop-shadow-md">200+ Eco-Friendly Items</p>
                
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">GOTS</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Organic</span>
                  <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full border border-white/30">Recycled</span>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 mb-3 border border-white/30">
                  <p className="text-xs font-bold text-white mb-1">🌍 Impact:</p>
                  <p className="text-[10px] font-medium text-white/90">Carbon neutral shipping</p>
                  <p className="text-[10px] font-medium text-white/90">Plastic-free packaging</p>
                </div>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 pointer-events-auto">
                  <span className="text-xs font-bold text-white">Go Green</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`hidden sm:block absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-xs font-medium tracking-wider uppercase drop-shadow-lg">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/40 backdrop-blur-sm bg-white/10 flex justify-center pt-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <div className="w-1.5 h-3 bg-white rounded-full animate-bounce shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
        </div>
      </div>
    </section>
  )
}
