'use client'

// Using inline SVG instead of lucide-react
const PackageOpen = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)
import Link from 'next/link'
import Button from '@/components/Button'

interface EmptyStateProps {
  categoryName?: string
  categoryPath?: string
  onClearFilters?: () => void
  showRecommendations?: boolean
}

export default function EmptyState({
  categoryName = 'this category',
  categoryPath = '/',
  onClearFilters,
  showRecommendations = true
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Icon */}
      <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
        <PackageOpen className="w-12 h-12 text-gray-400" />
      </div>
      
      {/* Heading */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
        No products match your filters
      </h2>
      
      {/* Description */}
      <p className="text-gray-600 mb-8 max-w-md">
        Try adjusting your filters or browse all {categoryName} to find what you're looking for
      </p>
      
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        {onClearFilters && (
          <Button
            onClick={onClearFilters}
            className="px-6 py-3"
          >
            Clear All Filters
          </Button>
        )}
        
        <Link href={categoryPath}>
          <Button
            variant="secondary"
            className="px-6 py-3"
          >
            Shop All {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
          </Button>
        </Link>
      </div>
      
      {/* Optional recommendation hint */}
      {showRecommendations && (
        <p className="text-sm text-gray-500 mt-8">
          Check out our recommendations below based on your browsing history
        </p>
      )}
    </div>
  )
}
