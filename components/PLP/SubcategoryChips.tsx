'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useRef, useEffect, useState } from 'react'
// Using inline SVG instead of lucide-react
const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)
import type { CategoryMeta } from '@/types/category'

interface SubcategoryChipsProps {
  parentPath: string
  parentName: string
  subcategories: CategoryMeta[]
  activeSubcategory?: string
}

export default function SubcategoryChips({
  parentPath,
  parentName,
  subcategories,
  activeSubcategory
}: SubcategoryChipsProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftGradient, setShowLeftGradient] = useState(false)
  const [showRightGradient, setShowRightGradient] = useState(false)
  
  const queryString = searchParams.toString()
  const appendQuery = (path: string) => queryString ? `${path}?${queryString}` : path
  
  // Check scroll position for gradient visibility
  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return
    
    setShowLeftGradient(container.scrollLeft > 0)
    setShowRightGradient(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 1
    )
  }
  
  useEffect(() => {
    checkScroll()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', checkScroll)
      window.addEventListener('resize', checkScroll)
      return () => {
        container.removeEventListener('scroll', checkScroll)
        window.removeEventListener('resize', checkScroll)
      }
    }
  }, [subcategories])
  
  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return
    
    const scrollAmount = 200
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    })
  }
  
  return (
    <div className="relative mb-6">
      {/* Left gradient */}
      {showLeftGradient && (
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      )}
      
      {/* Right gradient */}
      {showRightGradient && (
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      )}
      
      {/* Scroll buttons (desktop only) */}
      {showLeftGradient && (
        <button
          onClick={() => scroll('left')}
          className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
      )}
      
      {showRightGradient && (
        <button
          onClick={() => scroll('right')}
          className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      )}
      
      {/* Chip container */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        role="navigation"
        aria-label="Subcategory navigation"
      >
        {/* "All" chip */}
        <Link
          href={appendQuery(parentPath)}
          className={`
            flex-shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-medium transition-all
            ${!activeSubcategory
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-primary-light hover:border-primary border border-gray-200'
            }
          `}
        >
          All {parentName}
        </Link>
        
        {/* Subcategory chips */}
        {subcategories.map((subcat) => {
          const isActive = pathname === subcat.path || activeSubcategory === subcat.id
          
          return (
            <Link
              key={subcat.id}
              href={appendQuery(subcat.path)}
              className={`
                flex-shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-medium transition-all
                ${isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-light hover:border-primary border border-gray-200'
                }
              `}
            >
              {subcat.name}
              {subcat.itemCount !== undefined && (
                <span className="ml-1.5 opacity-80">({subcat.itemCount})</span>
              )}
            </Link>
          )
        })}
      </div>
      

    </div>
  )
}
