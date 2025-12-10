'use client'

import { useState, useEffect } from 'react'
// Using inline SVG instead of lucide-react
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

const ChevronUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
)
import ColorFilter from './ColorFilter'
import SizeFilter from './SizeFilter'
import PriceFilter from './PriceFilter'
import SustainabilityFilter from './SustainabilityFilter'
import RatingFilter from './RatingFilter'
import type { FilterState } from '@/types/category'
import type { Product } from '@/types'

interface FilterPanelProps {
  products: Product[]
  filters: FilterState
  onChange: (filters: FilterState) => void
  colorCounts?: Record<string, number>
  sizeCounts?: Record<string, number>
}

interface CollapsibleSectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function CollapsibleSection({ title, defaultOpen = true, children }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  
  // Persist state in sessionStorage
  useEffect(() => {
    const key = `filter-section-${title}`
    const stored = sessionStorage.getItem(key)
    if (stored !== null) {
      setIsOpen(stored === 'true')
    }
  }, [title])
  
  const toggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    sessionStorage.setItem(`filter-section-${title}`, String(newState))
  }
   
  return (
    <div className="border-b border-gray-200/60 dark:border-slate-700/60 pb-5 mb-5 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-3 text-left group hover:bg-gray-50/50 dark:hover:bg-slate-700/30 rounded-lg px-2 -mx-2 transition-all duration-200"
        aria-expanded={isOpen}
      >
        <h3 className="text-base font-bold text-gray-900 dark:text-slate-100 tracking-wide">{title}</h3>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500 dark:text-slate-400 group-hover:text-gray-700 dark:group-hover:text-slate-300 transition-colors duration-200" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 dark:text-slate-400 group-hover:text-gray-700 dark:group-hover:text-slate-300 transition-colors duration-200" />
        )}
      </button>
      {isOpen && <div className="mt-4 px-1">{children}</div>}
    </div>
  )
}

export default function FilterPanel({
  products,
  filters,
  onChange,
  colorCounts,
  sizeCounts
}: FilterPanelProps) {
  // Extract available filter options from products
  const availableColors = Array.from(
    new Set(products.flatMap(p => p.colors.map(c => ({ name: c.name, hex: c.hex }))))
  )
  
  const colorOptions = availableColors
    .map(color => ({
      name: color.name,
      hex: color.hex,
      count: colorCounts?.[color.name]
    }))
    .filter((c, i, arr) => arr.findIndex(x => x.name === c.name) === i)
  
  const availableSizes = Array.from(new Set(products.flatMap(p => p.sizes)))
  
  const availableSustainabilityTags = Array.from(
    new Set(products.flatMap(p => p.sustainabilityTags || []))
  )
  
  const minPrice = Math.min(...products.map(p => p.price.sale || p.price.regular))
  const maxPrice = Math.max(...products.map(p => p.price.sale || p.price.regular))
  
  // Count products matching rating filter
  const ratingCount = products.filter(p => p.rating >= 4).length
  
  return (
    <aside
      className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 rounded-2xl p-6 sticky top-6 shadow-lg dark:shadow-slate-900/20"
      aria-label="Product filters"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Filters</h2>
        <button
          onClick={() => onChange({
            colors: [],
            sizes: [],
            minPrice: 0,
            maxPrice: 0,
            sustainability: [],
            minRating: undefined,
            searchQuery: undefined
          })}
          className="text-sm font-semibold text-primary hover:text-primary-dark dark:text-primary-light dark:hover:text-primary underline decoration-2 underline-offset-2 transition-all duration-200"
        >
          Reset all
        </button>
      </div>
      
      {/* Color Filter */}
      {colorOptions.length > 0 && (
        <CollapsibleSection title="Color" defaultOpen={true}>
          <ColorFilter
            colors={colorOptions}
            selectedColors={filters.colors}
            onChange={(colors) => onChange({ ...filters, colors })}
          />
        </CollapsibleSection>
      )}
      
      {/* Size Filter */}
      {availableSizes.length > 0 && (
        <CollapsibleSection title="Size" defaultOpen={true}>
          <SizeFilter
            sizes={availableSizes}
            selectedSizes={filters.sizes}
            sizeCounts={sizeCounts}
            onChange={(sizes) => onChange({ ...filters, sizes })}
          />
        </CollapsibleSection>
      )}
      
      {/* Price Filter */}
      <CollapsibleSection title="Price Range" defaultOpen={true}>
        <PriceFilter
          minPrice={minPrice}
          maxPrice={maxPrice}
          selectedMin={filters.minPrice}
          selectedMax={filters.maxPrice}
          onChange={(min, max) => onChange({ ...filters, minPrice: min, maxPrice: max })}
        />
      </CollapsibleSection>
      
      {/* Sustainability Filter */}
      {availableSustainabilityTags.length > 0 && (
        <CollapsibleSection title="Sustainability" defaultOpen={false}>
          <SustainabilityFilter
            availableTags={availableSustainabilityTags}
            selectedTags={filters.sustainability}
            onChange={(sustainability) => onChange({ ...filters, sustainability })}
          />
        </CollapsibleSection>
      )}
      
      {/* Rating Filter */}
      <CollapsibleSection title="Customer Rating" defaultOpen={false}>
        <RatingFilter
          minRating={filters.minRating}
          productCount={ratingCount}
          onChange={(minRating) => onChange({ ...filters, minRating })}
        />
      </CollapsibleSection>
    </aside>
  )
}