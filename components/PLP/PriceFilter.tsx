'use client'

import { useState, useEffect } from 'react'

interface PriceFilterProps {
  minPrice: number
  maxPrice: number
  selectedMin: number
  selectedMax: number
  onChange: (min: number, max: number) => void
}

export default function PriceFilter({
  minPrice,
  maxPrice,
  selectedMin,
  selectedMax,
  onChange
}: PriceFilterProps) {
  const [localMin, setLocalMin] = useState(selectedMin || minPrice)
  const [localMax, setLocalMax] = useState(selectedMax || maxPrice)
  const [isDragging, setIsDragging] = useState(false)
  
  // Update local state when props change
  useEffect(() => {
    if (!isDragging) {
      setLocalMin(selectedMin || minPrice)
      setLocalMax(selectedMax || maxPrice)
    }
  }, [selectedMin, selectedMax, minPrice, maxPrice, isDragging])
  
  // Debounced onChange (300ms after user stops interacting)
  useEffect(() => {
    if (isDragging) return
    
    const timer = setTimeout(() => {
      if (localMin !== selectedMin || localMax !== selectedMax) {
        onChange(localMin, localMax)
      }
    }, 300)
    
    return () => clearTimeout(timer)
  }, [localMin, localMax, isDragging])
  
  const handleMinChange = (value: number) => {
    const newMin = Math.min(value, localMax - 1)
    setLocalMin(newMin)
  }
  
  const handleMaxChange = (value: number) => {
    const newMax = Math.max(value, localMin + 1)
    setLocalMax(newMax)
  }
  
  const selectPreset = (min: number, max: number) => {
    setLocalMin(min)
    setLocalMax(max)
    onChange(min, max)
  }
  
  const presetRanges = [
    { label: 'Under $50', min: minPrice, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: maxPrice }
  ].filter(range => range.max <= maxPrice || range.min < maxPrice)
  
  const minPercent = ((localMin - minPrice) / (maxPrice - minPrice)) * 100
  const maxPercent = ((localMax - minPrice) / (maxPrice - minPrice)) * 100
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-900">Price Range</h3>
      
      {/* Price display */}
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-gray-900">
          ${localMin}
        </span>
        <span className="text-gray-400">—</span>
        <span className="font-medium text-gray-900">
          ${localMax}
        </span>
      </div>
      
      {/* Dual thumb slider */}
      <div className="relative pt-2 pb-6">
        {/* Track background */}
        <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-200 rounded-full -translate-y-1/2" />
        
        {/* Active track fill */}
        <div
          className="absolute top-1/2 h-2 bg-primary rounded-full -translate-y-1/2"
          style={{
            left: `${minPercent}%`,
            right: `${100 - maxPercent}%`
          }}
        />
        
        {/* Min thumb */}
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={localMin}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute top-1/2 left-0 right-0 w-full h-2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          style={{ zIndex: localMin > maxPrice - 20 ? 5 : 3 }}
          aria-label="Minimum price"
        />
        
        {/* Max thumb */}
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={localMax}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute top-1/2 left-0 right-0 w-full h-2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          style={{ zIndex: 4 }}
          aria-label="Maximum price"
        />
      </div>
      
      {/* Preset ranges (mobile friendly) */}
      <div className="space-y-2 pt-2">
        <p className="text-xs text-gray-500 mb-2">Quick select:</p>
        <div className="grid grid-cols-2 gap-2">
          {presetRanges.map((preset) => (
            <button
              key={preset.label}
              onClick={() => selectPreset(preset.min, preset.max)}
              className="px-3 py-2 text-xs rounded-md bg-gray-100 hover:bg-primary-light hover:text-primary transition-colors text-left"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
      

    </div>
  )
}
