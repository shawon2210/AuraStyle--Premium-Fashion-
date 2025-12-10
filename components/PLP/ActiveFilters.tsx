'use client'

// Using inline SVG instead of lucide-react
const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

interface ActiveFilter {
  type: 'color' | 'size' | 'price' | 'sustainability' | 'rating' | 'search'
  label: string
  value: string | number | [number, number]
}

interface ActiveFiltersProps {
  filters: ActiveFilter[]
  onRemove: (filter: ActiveFilter) => void
  onClearAll: () => void
}

export default function ActiveFilters({
  filters,
  onRemove,
  onClearAll
}: ActiveFiltersProps) {
  if (filters.length === 0) return null
  
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6 p-5 bg-gray-50/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-slate-700/50 shadow-sm">
      <span className="text-sm font-semibold text-gray-800 dark:text-slate-200 tracking-wide">Active filters:</span>
      
      {filters.map((filter, index) => (
        <button
          key={`${filter.type}-${filter.value}-${index}`}
          onClick={() => onRemove(filter)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-full text-sm font-medium text-gray-700 dark:text-slate-200 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-all duration-200 group shadow-sm hover:shadow-md transform hover:scale-105"
          aria-label={`Remove filter: ${filter.label}`}
        >
          <span className="font-medium">{filter.label}</span>
          <X className="w-4 h-4 text-gray-400 dark:text-slate-400 group-hover:text-primary transition-colors duration-200" />
        </button>
      ))}
      
      {filters.length > 1 && (
        <button
          onClick={onClearAll}
          className="ml-2 text-sm font-semibold text-primary hover:text-primary-dark dark:text-primary-light dark:hover:text-primary underline decoration-2 underline-offset-2 hover:decoration-primary transition-all duration-200"
          aria-label="Clear all filters"
        >
          Clear all
        </button>
      )}
    </div>
  )
}

/**
 * Helper function to convert FilterState to ActiveFilter array
 */
export function filterStateToActiveFilters(filters: {
  colors: string[]
  sizes: string[]
  minPrice: number
  maxPrice: number
  sustainability: string[]
  minRating?: number
  searchQuery?: string
}): ActiveFilter[] {
  const active: ActiveFilter[] = []
  
  // Colors
  filters.colors.forEach(color => {
    active.push({
      type: 'color',
      label: capitalizeFirst(color),
      value: color
    })
  })
  
  // Sizes
  filters.sizes.forEach(size => {
    active.push({
      type: 'size',
      label: `Size ${size}`,
      value: size
    })
  })
  
  // Price range
  if (filters.minPrice > 0 || filters.maxPrice > 0) {
    active.push({
      type: 'price',
      label: `$${filters.minPrice} - $${filters.maxPrice}`,
      value: [filters.minPrice, filters.maxPrice]
    })
  }
  
  // Sustainability
  filters.sustainability.forEach(tag => {
    active.push({
      type: 'sustainability',
      label: capitalizeFirst(tag),
      value: tag
    })
  })
  
  // Rating
  if (filters.minRating) {
    active.push({
      type: 'rating',
      label: `${filters.minRating}+ Stars`,
      value: filters.minRating
    })
  }
  
  // Search
  if (filters.searchQuery) {
    active.push({
      type: 'search',
      label: `"${filters.searchQuery}"`,
      value: filters.searchQuery
    })
  }
  
  return active
}

function capitalizeFirst(str: string): string {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
