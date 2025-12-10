'use client'

interface SizeFilterProps {
  sizes: string[]
  selectedSizes: string[]
  sizeCounts?: Record<string, number>
  onChange: (sizes: string[]) => void
}

const STANDARD_SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL']

export default function SizeFilter({
  sizes,
  selectedSizes,
  sizeCounts,
  onChange
}: SizeFilterProps) {
  // Sort sizes by standard order
  const sortedSizes = [...sizes].sort((a, b) => {
    const indexA = STANDARD_SIZE_ORDER.indexOf(a)
    const indexB = STANDARD_SIZE_ORDER.indexOf(b)
    
    if (indexA === -1 && indexB === -1) return a.localeCompare(b)
    if (indexA === -1) return 1
    if (indexB === -1) return -1
    return indexA - indexB
  })
  
  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      onChange(selectedSizes.filter(s => s !== size))
    } else {
      onChange([...selectedSizes, size])
    }
  }
  
  const handleKeyDown = (e: React.KeyboardEvent, size: string) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggleSize(size)
    }
  }
  
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-900">Size</h3>
      
      <div className="flex flex-wrap gap-2">
        {sortedSizes.map((size) => {
          const isSelected = selectedSizes.includes(size)
          const count = sizeCounts?.[size]
          
          return (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              onKeyDown={(e) => handleKeyDown(e, size)}
              className={`
                min-w-[48px] h-12 px-3 rounded-lg text-sm font-medium transition-all
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${isSelected
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 border border-gray-200 hover:border-primary hover:bg-primary-light'
                }
              `}
              aria-label={`Filter by size: ${size}`}
              aria-pressed={isSelected}
              role="checkbox"
              aria-checked={isSelected}
            >
              <span className="block">{size}</span>
              {count !== undefined && (
                <span className={`block text-xs mt-0.5 ${isSelected ? 'opacity-80' : 'text-gray-500'}`}>
                  ({count})
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
