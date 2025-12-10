'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Home, Search, User, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

export default function FloatingSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const itemCount = useCartStore(state => state.getItemCount())

  return (
    <div 
      className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden lg:flex items-center group/sidebar"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Colorful trigger bar - always visible */}
      <div className="w-2 h-40 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-r-xl shadow-lg hover:w-3 transition-all duration-300 cursor-pointer" />
      
      {/* Glow effect */}
      <div className="absolute left-2 inset-y-0 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 rounded-3xl blur-2xl opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-700 w-64" />
      
      <div className={`floating-nav relative flex flex-col gap-2 transition-all duration-500 ease-out ml-2 backdrop-blur-xl bg-white/95 dark:bg-transparent border border-gray-200 dark:border-transparent rounded-2xl p-2 shadow-xl dark:shadow-none ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none'}`}>
        <Link
          href="/"
          className="nav-button relative flex items-center justify-center h-14 w-14 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-indigo-500/20 dark:hover:bg-indigo-500/30 border border-gray-200 dark:border-white/20 hover:border-indigo-400/50 transition-all duration-300 hover:scale-110 group/item active:scale-95"
          aria-label="Home"
        >
          <Home className="w-5 h-5 text-gray-700 dark:text-white/90 group-hover/item:text-indigo-600 dark:group-hover/item:text-white transition-colors duration-300" strokeWidth={2.5} />
        </Link>
        
        <Link
          href="/catalog"
          className="nav-button relative flex items-center justify-center h-14 w-14 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-blue-500/20 dark:hover:bg-blue-500/30 border border-gray-200 dark:border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:scale-110 group/item active:scale-95"
          aria-label="Search"
        >
          <Search className="w-5 h-5 text-gray-700 dark:text-white/90 group-hover/item:text-blue-600 dark:group-hover/item:text-white transition-colors duration-300" strokeWidth={2.5} />
        </Link>
        
        <Link
          href="/account"
          className="nav-button relative flex items-center justify-center h-14 w-14 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-purple-500/20 dark:hover:bg-purple-500/30 border border-gray-200 dark:border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:scale-110 group/item active:scale-95"
          aria-label="Account"
        >
          <User className="w-5 h-5 text-gray-700 dark:text-white/90 group-hover/item:text-purple-600 dark:group-hover/item:text-white transition-colors duration-300" strokeWidth={2.5} />
        </Link>
        
        <Link
          href="/cart"
          className="nav-button relative flex items-center justify-center h-14 w-14 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-pink-500/20 dark:hover:bg-pink-500/30 border border-gray-200 dark:border-white/20 hover:border-pink-400/50 transition-all duration-300 hover:scale-110 group/item active:scale-95"
          aria-label="Cart"
        >
          <ShoppingBag className="w-5 h-5 text-gray-700 dark:text-white/90 group-hover/item:text-pink-600 dark:group-hover/item:text-white transition-colors duration-300" strokeWidth={2.5} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
              {itemCount}
            </span>
          )}
        </Link>
      </div>

      <style jsx>{`
        .floating-nav {
          box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px,
            rgba(0, 73, 144, 0.5) 5px 10px 15px;
        }

      `}</style>
    </div>
  )
}
