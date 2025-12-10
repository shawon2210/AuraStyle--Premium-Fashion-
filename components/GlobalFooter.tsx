'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Instagram, Twitter, Facebook, Mail, ArrowRight, MapPin, Phone, Clock, Send, Sparkles, Heart, ChevronUp, Globe, CreditCard, Shield } from 'lucide-react'
import SocialMediaButtons from './SocialMediaButtons'

// Hook for intersection observer animations
const useInView = (options = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return { ref, isInView };
};

const footerSections = {
  shop: {
    title: 'Shop',
    links: [
      { name: 'Women', href: '/women' },
      { name: 'Men', href: '/men' },
      { name: 'New Arrivals', href: '/new' },
      { name: 'Deals', href: '/deals' },
      { name: 'Sustainable', href: '/sustainable-collection' }
    ]
  },
  customerService: {
    title: 'Help',
    links: [
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns', href: '/returns' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQ', href: '/faq' }
    ]
  },
  company: {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Sustainability', href: '/sustainability' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Investors', href: '/investors' }
    ]
  }
}



export default function GlobalFooter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  
  const { ref: newsletterRef, isInView: newsletterInView } = useInView();
  const { ref: linksRef, isInView: linksInView } = useInView();
  const { ref: bottomRef, isInView: bottomInView } = useInView();
  
  // Show back to top button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubscribed(true)
    setIsSubmitting(false)
    setEmail('')
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* Animated Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-xl group ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        <span className="absolute inset-0 rounded-full bg-white/20 animate-ping-slow opacity-0 group-hover:opacity-100" />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section - Enhanced */}
        <div ref={newsletterRef} className={`py-12 lg:py-20 border-b border-gray-200 dark:border-gray-800 transition-all duration-1000 ${newsletterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/40 dark:to-blue-900/40 text-purple-700 dark:text-purple-300 px-5 py-2.5 rounded-full text-sm font-medium mb-6 animate-float-subtle">
              <Sparkles className="w-4 h-4 animate-pulse" />
              Stay Updated
              <Heart className="w-4 h-4 text-pink-500 animate-heartbeat" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Newsletter</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg leading-relaxed">
              Subscribe for exclusive offers, early access to new arrivals, and style tips delivered to your inbox.
            </p>
            
            <form onSubmit={handleEmailSubmit} className="relative max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:shadow-lg transition-all text-gray-900 dark:text-white placeholder-gray-500"
                    required
                    disabled={isSubmitting}
                  />
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting || isSubscribed}
                  className={`group px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px] ${
                    isSubscribed 
                      ? 'bg-green-500 text-white shadow-green-500/25 shadow-lg' 
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95'
                  } ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isSubscribed ? (
                    <>
                      <svg className="w-5 h-5 animate-scale-in" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Subscribed!
                    </>
                  ) : isSubmitting ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Joining...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>

        {/* Main Footer Content - Enhanced */}
        <div ref={linksRef} className={`py-12 lg:py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12 transition-all duration-1000 delay-200 ${linksInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block text-2xl font-black text-gray-900 dark:text-white mb-6 group">
              <span className="relative">
                <span className="group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Aura</span>
                <span className="text-purple-600 dark:text-purple-400">Style</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-500" />
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed max-w-sm">
              Elevating everyday fashion with timeless elegance and sustainable practices. 
              Premium quality, conscious craftsmanship.
            </p>
            
            {/* Contact Info with hover effects */}
            <div className="space-y-3 mb-6">
              <div className="group flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 group-hover:scale-110 transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>123 Uttara, Dhaka, NY 10001</span>
              </div>
              <div className="group flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 group-hover:scale-110 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span>01766998555</span>
              </div>
              <div className="group flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-purple-100 dark:hover:bg-purple-900/30 group-hover:scale-110 transition-all">
                  <Clock className="w-4 h-4" />
                </div>
                <span>Mon-Fri: 9am-6pm </span>
              </div>
            </div>

            {/* Social Icons */}
            <SocialMediaButtons />


          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-5">
              {footerSections.shop.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.shop.links.map((link, idx) => (
                <li key={link.name} style={{ animationDelay: `${idx * 50}ms` }}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 text-sm"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-5">
              {footerSections.customerService.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.customerService.links.map((link, idx) => (
                <li key={link.name} style={{ animationDelay: `${idx * 50}ms` }}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 text-sm"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-5">
              {footerSections.company.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.company.links.map((link, idx) => (
                <li key={link.name} style={{ animationDelay: `${idx * 50}ms` }}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 text-sm"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>


        </div>

        {/* Payment Methods */}
        <div className="flex flex-wrap items-center justify-center gap-4 py-8 border-t border-gray-200 dark:border-gray-800">
          <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">We Accept</span>
          <div className="flex items-center gap-3">
            {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'].map((method) => (
              <div 
                key={method}
                className="w-12 h-8 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-gray-400 hover:border-purple-500 hover:shadow-sm transition-all"
              >
                {method.slice(0, 4)}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar - Enhanced */}
        <div ref={bottomRef} className={`py-8 border-t border-gray-200 dark:border-gray-800 transition-all duration-1000 delay-400 ${bottomInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          

          
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <p className="text-gray-500 dark:text-gray-500 text-sm flex items-center gap-1.5">
                © {new Date().getFullYear()} AuraStyle. Made with 
                <Heart className="w-3 h-3 text-red-500 animate-heartbeat" fill="currentColor" />
                by Shawon
              </p>
              <div className="flex items-center gap-4 text-sm">
                <Link href="/terms" className="text-gray-500 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:underline">
                  Terms
                </Link>
                <span className="text-gray-300 dark:text-gray-700">•</span>
                <Link href="/privacy" className="text-gray-500 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:underline">
                  Privacy
                </Link>
                <span className="text-gray-300 dark:text-gray-700">•</span>
                <Link href="/accessibility" className="text-gray-500 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:underline">
                  Accessibility
                </Link>
              </div>
            </div>

            {/* Language/Currency Selector with improved styling */}
            <div className="flex items-center gap-3">
              <div className="relative group">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <select className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer transition-all hover:bg-gray-200 dark:hover:bg-gray-700 appearance-none">
                  <option>🇺🇸 English</option>
                  <option>🇪🇸 Español</option>
                  <option>🇫🇷 Français</option>
                </select>
              </div>
              <div className="relative group">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <select className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer transition-all hover:bg-gray-200 dark:hover:bg-gray-700 appearance-none">
                  <option>USD $</option>
                  <option>EUR €</option>
                  <option>GBP £</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}