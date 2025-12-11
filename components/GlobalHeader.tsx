'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X, ChevronRight, User, Sparkles, Zap, ChevronDown, Grid3X3, Star, Percent, Home, TrendingUp, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import ThemeToggle from './ThemeToggle';
import { Product } from '@/types';
import { DEMO_PRODUCTS } from '@/lib/demoData';
import clsx from 'clsx';

const categoryNavigation = [
  { name: 'Women', href: '/women', icon: '👗' },
  { name: 'Men', href: '/men', icon: '👔' },
  { name: 'Kids', href: '/kids', icon: '🧒' },
  { name: 'Accessories', href: '/accessories', icon: '👜' },
  { name: 'Sustainable', href: '/sustainable-collection', icon: '🌿', badge: 'ECO' },
];

export default function GlobalHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [bannerVisible, setBannerVisible] = useState(true);
  const itemCount = useCartStore(state => state.getItemCount());
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    const timer = setTimeout(() => {
      const results = DEMO_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSearchResults(results);
      setIsSearching(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setCategoryDropdownOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setCategoryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header 
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-transform duration-300',
          {
            'translate-y-0': headerVisible,
            '-translate-y-full': !headerVisible,
            'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-800/50': isScrolled,
            'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-transparent': !isScrolled,
          }
        )}
        onKeyDown={handleKeyDown}
      >
        {/* Promo banner */}
        {bannerVisible && (
          <div className={clsx(
            'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-center py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 shadow-sm relative',
            { 'h-0 py-0 opacity-0': isScrolled }
          )}>
            <p className="flex items-center justify-center gap-2 sm:gap-3">
              <Sparkles className="w-4 h-4 sm:w-4 sm:h-4 animate-pulse" />
              <span className="tracking-wide">Free shipping on orders over $50</span>
              <span className="mx-1 sm:mx-2 hidden xs:inline opacity-70">•</span>
              <span className="hidden sm:inline font-bold tracking-wide">Get 10% off with code: WELCOME10</span>
              <Tag className="w-4 h-4 sm:w-4 sm:h-4 hidden xs:block" />
            </p>
            {/* Close Button */}
            <button
              onClick={() => setBannerVisible(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-all duration-200 active:scale-95 group"
              aria-label="Close banner"
            >
              <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        )}

        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
            
            {/* Left Section - Logo, Home */}
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
              {/* Mobile Menu Button */}
              <button
                type="button"
                className="lg:hidden relative p-2.5 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 dark:hover:from-gray-800 dark:hover:to-gray-700 transition-all duration-300 hover:shadow-md active:scale-95 group"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open main menu"
              >
                <Menu className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              </button>

              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                  <div className="relative h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-gray-900 dark:bg-gray-100 shadow-xl ring-2 ring-purple-200 dark:ring-purple-700 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 opacity-80" />
                    <div className="relative flex items-center justify-center gap-0.5 text-white font-black text-lg sm:text-xl tracking-tight drop-shadow-lg">
                      <span>A</span><span className="text-pink-100">S</span>
                    </div>
                    <span className="absolute -bottom-1 right-1 px-1.5 py-0.5 rounded-full text-[8px] font-bold bg-white/90 text-purple-700 shadow">2025</span>
                  </div>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-indigo-700 group-hover:via-purple-700 group-hover:to-pink-700 transition-all duration-300">
                    AuraStyle
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-gray-500 dark:text-gray-400 uppercase">Elevated Fashion</span>
                </div>
              </Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden lg:flex items-center gap-3">
                {/* Category Dropdown - Desktop */}
                <div className="relative" ref={categoryDropdownRef}>
                  <button
                    onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                    className="relative flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 group overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <Grid3X3 className="w-4 h-4 relative z-10 group-hover:rotate-90 transition-transform duration-300" />
                    <span className="relative z-10">Categories</span>
                    <ChevronDown className={clsx('w-4 h-4 relative z-10 transition-transform duration-300', { 'rotate-180': categoryDropdownOpen })} />
                  </button>

                  <div className={clsx(
                    'absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 z-50',
                    {
                      'opacity-100 scale-100': categoryDropdownOpen,
                      'opacity-0 scale-95 pointer-events-none': !categoryDropdownOpen,
                    }
                  )}>
                    <div className="p-1.5">
                      {categoryNavigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setCategoryDropdownOpen(false)}
                          className="group flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <span className="text-lg">{item.icon}</span>
                          <span className="font-medium text-sm flex-1">{item.name}</span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-green-500 text-white">
                              {item.badge}
                            </span>
                          )}
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link href="/catalog?sort=newest" className="relative flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-300 group overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <TrendingUp className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <span className="relative z-10">New Arrivals</span>
                </Link>
                <Link href="/deals" className="relative flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-md hover:shadow-xl transition-all duration-300 active:scale-95 group overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-red-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <Percent className="w-4 h-4 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative z-10">Deals</span>
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></span>
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
                </Link>
              </div>

              <div className="hidden lg:block w-px h-5 bg-gray-200 dark:bg-gray-700"></div>

              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="relative p-2.5 rounded-xl text-gray-700 dark:text-gray-200 bg-white/70 dark:bg-gray-800/70 border border-gray-200/70 dark:border-gray-700/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group"
                aria-label="Search"
              >
                <Search className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              </button>
              
              <Link href="/wishlist" className="hidden lg:block relative p-2.5 rounded-xl text-gray-700 dark:text-gray-200 bg-white/70 dark:bg-gray-800/70 border border-gray-200/70 dark:border-gray-700/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group" aria-label="Wishlist">
                <Heart className="h-5 w-5 group-hover:scale-110 group-hover:fill-pink-600 dark:group-hover:fill-pink-400 transition-all duration-300" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              </Link>
              
              <Link href="/account" className="hidden lg:block relative p-2.5 rounded-xl text-gray-700 dark:text-gray-200 bg-white/70 dark:bg-gray-800/70 border border-gray-200/70 dark:border-gray-700/70 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group" aria-label="Account">
                <User className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              </Link>
              
              <ThemeToggle />
              {/* Compact CTA in header */}
              <div className="hidden md:block ml-2">
                {/* @ts-ignore */}
                <HeroCTAButton compact />
              </div>

              <Link href="/cart" className="relative p-2.5 rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 border border-purple-200/60 dark:border-purple-800/60 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group overflow-hidden" aria-label="Shopping cart">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <ShoppingBag className="h-5 w-5 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[22px] h-5.5 px-2 rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold shadow-lg ring-2 ring-white dark:ring-gray-900 animate-pulse">{itemCount}</span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search overlay */}
        <div className={clsx(
          'absolute top-full left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 shadow-lg transition-opacity duration-300',
          { 'opacity-100': searchOpen, 'opacity-0 pointer-events-none': !searchOpen }
        )}>
          <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full pl-14 pr-12 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-transparent rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              )}
            </div>
            
            {searchResults.length > 0 && (
              <div className="mt-6 space-y-2">
                <h3 className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Results</h3>
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden flex-shrink-0">
                      {product.colors?.[0]?.images?.[0] && (
                        <img src={product.colors[0].images[0]} alt={product.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{product.category}</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">${product.price.sale || product.price.regular}</p>
                  </Link>
                ))}
              </div>
            )}
            
            {!searchQuery && (
              <div className="mt-6">
                <h3 className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Trending</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Summer Dresses', 'Linen Shirts', 'New Arrivals'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={clsx('lg:hidden fixed inset-0 z-60', { 'visible': mobileMenuOpen, 'invisible': !mobileMenuOpen })}>
        <div 
          className={clsx('fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity', { 'opacity-100': mobileMenuOpen, 'opacity-0': !mobileMenuOpen })}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        
        <div className={clsx(
          'fixed left-0 top-0 h-full w-full max-w-xs bg-white dark:bg-gray-900 shadow-xl transform transition-transform duration-300 ease-in-out',
          { 'translate-x-0': mobileMenuOpen, '-translate-x-full': !mobileMenuOpen }
        )}>
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <Link 
              href="/" 
              className="text-xl font-black text-gray-900 dark:text-white tracking-tight"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">AuraStyle</span>
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-md text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border border-transparent rounded-md text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>
          
          <nav className="p-4 space-y-1">
            <Link href="/" className="flex items-center gap-3 py-3 px-4 rounded-lg text-base font-bold text-gray-800 dark:text-gray-200 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-gray-800 dark:hover:to-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>
              <Home className="w-5 h-5" />
              Home
            </Link>
            <Link href="/catalog?sort=newest" className="flex items-center gap-3 py-3 px-4 rounded-lg text-base font-bold text-gray-800 dark:text-gray-200 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-gray-800 dark:hover:to-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>
              <TrendingUp className="w-5 h-5" />
              New Arrivals
            </Link>
            <Link href="/deals" className="flex items-center gap-3 py-3 px-4 rounded-lg text-base font-bold bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 shadow-md hover:shadow-lg transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>
              <Percent className="w-5 h-5" />
              Deals
            </Link>

            <div className="pt-4">
              <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Categories</p>
              <div className="mt-2 space-y-1">
                {categoryNavigation.map((item) => (
                  <Link 
                    key={item.name}
                    href={item.href} 
                    className="flex items-center gap-3 py-3 px-4 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-gray-800 dark:hover:to-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="text-xl">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
            
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex justify-around gap-2">
              <Link href="/wishlist" className="p-3 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gradient-to-br hover:from-pink-50 hover:to-red-50 dark:hover:from-gray-700 dark:hover:to-gray-600 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200 hover:shadow-md" onClick={() => setMobileMenuOpen(false)}>
                <Heart className="w-6 h-6" />
              </Link>
              <Link href="/account" className="p-3 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-gray-700 dark:hover:to-gray-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 hover:shadow-md" onClick={() => setMobileMenuOpen(false)}>
                <User className="w-6 h-6" />
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
