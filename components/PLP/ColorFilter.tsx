'use client'

// Using inline SVG instead of lucide-react
const Check = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

interface ColorOption {
  name: string
  hex: string
  count?: number
}

interface ColorFilterProps {
  colors: ColorOption[]
  selectedColors: string[]
  onChange: (colors: string[]) => void
}

export default function ColorFilter({
  colors,
  selectedColors,
  onChange
}: ColorFilterProps) {
  const toggleColor = (colorName: string) => {
    if (selectedColors.includes(colorName)) {
      onChange(selectedColors.filter(c => c !== colorName))
    } else {
      onChange([...selectedColors, colorName])
    }
  }
  
  const handleKeyDown = (e: React.KeyboardEvent, colorName: string) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggleColor(colorName)
    }
  }
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {colors.map((color) => {
          const isSelected = selectedColors.includes(color.name.toLowerCase())
          
          return (
            <div key={color.name} className="flex flex-col items-center gap-2">
              <button
                onClick={() => toggleColor(color.name.toLowerCase())}
                onKeyDown={(e) => handleKeyDown(e, color.name.toLowerCase())}
                className={`
                  relative w-12 h-12 rounded-full transition-all duration-300 transform hover:scale-110
                  focus:outline-none focus:ring-3 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-slate-800
                  ${isSelected ? 'ring-3 ring-primary ring-offset-2 dark:ring-offset-slate-800 scale-110 shadow-lg' : 'ring-2 ring-gray-300 dark:ring-slate-600 hover:ring-primary/50 shadow-md hover:shadow-lg'}
                `}
                style={{ backgroundColor: color.hex }}
                aria-label={`Filter by color: ${color.name}`}
                aria-pressed={isSelected}
                role="checkbox"
                aria-checked={isSelected}
              >
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check 
                      className="w-6 h-6" 
                      style={{ 
                        color: isLightColor(color.hex) ? '#000000' : '#FFFFFF',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                      }} 
                    />
                  </div>
                )}
              </button>
              
              <div className="text-center">
                <span className="text-xs font-medium text-gray-700 dark:text-slate-300 block truncate max-w-[70px] leading-tight">
                  {color.name}
                </span>
                {color.count !== undefined && (
                  <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">({color.count})</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Helper to determine if color is light (for checkmark visibility)
function isLightColor(hex: string): boolean {
  const rgb = hexToRgb(hex)
  if (!rgb) return false
  
  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255
  return luminance > 0.5
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}
