'use client'

// Using inline SVG instead of lucide-react
const Leaf = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const Recycle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
)

const Heart = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
)

const Award = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)

interface SustainabilityFilterProps {
  availableTags: string[]
  selectedTags: string[]
  onChange: (tags: string[]) => void
}

const TAG_CONFIG: Record<string, { label: string; icon: any; color: string }> = {
  'eco-friendly': { label: 'Eco-Friendly', icon: Leaf, color: 'text-green-600' },
  'organic': { label: 'Organic', icon: Leaf, color: 'text-green-600' },
  'recycled': { label: 'Recycled', icon: Recycle, color: 'text-blue-600' },
  'vegan': { label: 'Vegan', icon: Heart, color: 'text-purple-600' },
  'gots': { label: 'GOTS Certified', icon: Award, color: 'text-emerald-600' },
  'carbon-neutral': { label: 'Carbon Neutral', icon: Leaf, color: 'text-teal-600' }
}

export default function SustainabilityFilter({
  availableTags,
  selectedTags,
  onChange
}: SustainabilityFilterProps) {
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter(t => t !== tag))
    } else {
      onChange([...selectedTags, tag])
    }
  }
  
  const handleKeyDown = (e: React.KeyboardEvent, tag: string) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggleTag(tag)
    }
  }
  
  // Filter to only show available tags with config
  const visibleTags = availableTags.filter(tag => TAG_CONFIG[tag])
  
  if (visibleTags.length === 0) return null
  
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-900">Sustainability</h3>
      
      <div className="space-y-2">
        {visibleTags.map((tag) => {
          const isSelected = selectedTags.includes(tag)
          const config = TAG_CONFIG[tag]
          const Icon = config.icon
          
          return (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              onKeyDown={(e) => handleKeyDown(e, tag)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${isSelected
                  ? 'bg-secondary text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-secondary hover:bg-secondary-light'
                }
              `}
              aria-label={`Filter by sustainability: ${config.label}`}
              aria-pressed={isSelected}
              role="checkbox"
              aria-checked={isSelected}
            >
              <Icon 
                className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-white' : config.color}`} 
              />
              <span className="flex-1 text-left">{config.label}</span>
              {isSelected && (
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              )}
            </button>
          )
        })}
      </div>
      
      <p className="text-xs text-gray-500 pt-2">
        Select multiple options to see products with any of these certifications
      </p>
    </div>
  )
}
