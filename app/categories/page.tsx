'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const mainCategories = [
  {
    id: 'women',
    name: 'Women',
    icon: 'W',
    href: '/women',
    image: '/Women/women-category.jpg',
    description: 'Elegant styles for the modern woman',
    itemCount: '2,400+ items',
    gradient: 'from-rose-500/20 to-pink-500/20',
    accentColor: 'rose',
    subcategories: ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Activewear'],
  },
  {
    id: 'men',
    name: 'Men',
    icon: 'M',
    href: '/men',
    image: '/Men/men-category.jpg',
    description: 'Contemporary fashion for him',
    itemCount: '1,800+ items',
    gradient: 'from-blue-500/20 to-indigo-500/20',
    accentColor: 'blue',
    subcategories: ['Shirts', 'Pants', 'Suits', 'Casual', 'Sportswear'],
  },
  {
    id: 'kids',
    name: 'Kids',
    icon: 'K',
    href: '/kids',
    image: '/api/placeholder/600/800',
    description: 'Fun & comfortable for little ones',
    itemCount: '1,200+ items',
    gradient: 'from-amber-500/20 to-orange-500/20',
    accentColor: 'amber',
    subcategories: ['Girls', 'Boys', 'Baby', 'Teens', 'School Wear'],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: 'A',
    href: '/accessories',
    image: '/api/placeholder/600/800',
    description: 'Complete your look',
    itemCount: '3,500+ items',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accentColor: 'emerald',
    subcategories: ['Bags', 'Jewelry', 'Watches', 'Belts', 'Scarves'],
  },
  {
    id: 'sustainable',
    name: 'Sustainable',
    icon: 'S',
    href: '/sustainable-collection',
    image: '/api/placeholder/600/800',
    description: 'Eco-friendly fashion choices',
    itemCount: '800+ items',
    gradient: 'from-green-500/20 to-lime-500/20',
    accentColor: 'green',
    subcategories: ['Organic Cotton', 'Recycled', 'Vegan', 'Fair Trade', 'Upcycled'],
  },
];

export default function CategoriesPage() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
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
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-rose-200/30 to-pink-200/30 dark:from-rose-900/20 dark:to-pink-900/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full blur-3xl animate-float-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-amber-200/20 to-orange-200/20 dark:from-amber-900/10 dark:to-orange-900/10 rounded-full blur-3xl animate-float-slow animation-delay-4000" />
      </div>

      {/* Hero Section */}
      <section
        id="hero"
        ref={(el) => { sectionRefs.current['hero'] = el; }}
        className="relative py-20 lg:py-28 overflow-hidden"
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`transition-all duration-1000 ${visibleSections.has('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-100 to-pink-100 dark:from-rose-900/30 dark:to-pink-900/30 text-rose-700 dark:text-rose-300 text-sm font-medium rounded-full mb-6 animate-fade-in">
              Explore Our Collections
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Find Your Perfect
              <span className="block mt-2 bg-gradient-to-r from-rose-600 via-pink-600 to-violet-600 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">
                Style Category
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Discover curated collections tailored for every occasion, style preference, and lifestyle need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/deals"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-semibold rounded-full shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 transform hover:scale-105 transition-all duration-300"
              >
                <span>Shop Deals</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/catalog"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-full border-2 border-gray-200 dark:border-gray-700 hover:border-rose-300 dark:hover:border-rose-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <span>View Catalog</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Categories Grid */}
      <section
        id="categories"
        ref={(el) => { sectionRefs.current['categories'] = el; }}
        className="py-16 lg:py-24 relative z-10"
      >
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${visibleSections.has('categories') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Browse our extensive collection organized by style and preference
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainCategories.map((category, index) => (
              <Link
                key={category.id}
                href={category.href}
                className={`group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] ${
                  visibleSections.has('categories') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 100 + 300}ms` }}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 z-20 w-12 h-12 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{category.icon}</span>
                  </div>
                  {/* Item Count */}
                  <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-sm font-medium text-gray-900 dark:text-white shadow-lg">
                    {category.itemCount}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {category.description}
                  </p>

                  {/* Subcategories */}
                  <div className="flex flex-wrap gap-2">
                    {category.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub}
                        className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-full group-hover:bg-rose-100 dark:group-hover:bg-rose-900/30 group-hover:text-rose-700 dark:group-hover:text-rose-300 transition-colors duration-300"
                      >
                        {sub}
                      </span>
                    ))}
                    {category.subcategories.length > 3 && (
                      <span className="px-3 py-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                        +{category.subcategories.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Arrow Indicator */}
                  <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Subcategories */}
      <section
        id="featured"
        ref={(el) => { sectionRefs.current['featured'] = el; }}
        className="py-16 lg:py-24 bg-gradient-to-b from-gray-100/50 to-white dark:from-gray-800/30 dark:to-gray-900 relative z-10"
      >
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transition-all duration-1000 ${visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Popular This Season
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Trending categories our customers are loving right now
            </p>
          </div>

          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 transition-all duration-1000 delay-200 ${visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {['Summer Dresses', 'Casual Shirts', 'Active Wear', 'Designer Bags', 'Watches', 'Sunglasses'].map((item, index) => (
              <Link
                key={item}
                href={`/catalog?category=${item.toLowerCase().replace(' ', '-')}`}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 hover:shadow-xl transition-all duration-300"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-white font-medium text-sm group-hover:translate-y-[-4px] transition-transform">
                    {item}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        ref={(el) => { sectionRefs.current['cta'] = el; }}
        className="py-20 lg:py-28 relative z-10"
      >
        <div className="container mx-auto px-4">
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 via-pink-600 to-violet-600 p-12 lg:p-16 text-center transition-all duration-1000 ${visibleSections.has('cta') ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Upgrade Your Wardrobe?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Join thousands of fashion enthusiasts and get exclusive access to new arrivals, deals, and style tips.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-rose-600 font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <span>Start Shopping</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/deals"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <span>View Deals</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
