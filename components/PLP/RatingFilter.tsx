'use client'

// Using inline SVG instead of lucide-react
const Star = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
)

interface RatingFilterProps {
  minRating: number | undefined
  onChange: (minRating: number | undefined) => void
  productCount?: number
}

export default function RatingFilter({
  minRating,
  onChange,
  productCount
}: RatingFilterProps) {
  const isActive = minRating === 4
  
  const toggleRating = () => {
    onChange(isActive ? undefined : 4)
  }
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggleRating()
    }
  }
  
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-900">Customer Rating</h3>
      
      <button
        onClick={toggleRating}
        onKeyDown={handleKeyDown}
        className={`
          w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all
          focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
          ${isActive
            ? 'bg-primary-light border-2 border-primary text-primary font-medium'
            : 'bg-white border border-gray-200 text-gray-700 hover:border-primary hover:bg-gray-50'
          }
        `}
        aria-label="Filter by rating: 4 stars and above"
        aria-pressed={isActive}
        role="checkbox"
        aria-checked={isActive}
      >
        <div className="flex items-center gap-0.5">
          {[...Array(4)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${isActive ? 'fill-primary text-primary' : 'fill-amber-400 text-amber-400'}`}
            />
          ))}
          <Star className="w-4 h-4 text-gray-300" />
        </div>
        <span className="flex-1 text-left">4+ Stars</span>
        {productCount !== undefined && (
          <span className="text-xs text-gray-500">({productCount})</span>
        )}
      </button>
    </div>
  )
}
