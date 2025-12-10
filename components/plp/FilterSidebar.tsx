'use client'

import { X } from 'lucide-react'

interface FilterSidebarProps {
  isOpen: boolean
  onClose: () => void
  filters: {
    priceRange: [number, number]
    sizes: string[]
    colors: string[]
  }
  onFilterChange: (filters: any) => void
}

export default function FilterSidebar({ isOpen, onClose, filters, onFilterChange }: FilterSidebarProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto
        w-80 lg:w-64 bg-white z-50 lg:z-0
        transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-lg font-semibold">Filters</h2>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close filters"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">Price Range</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Under $50</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">$50 - $100</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">$100 - $200</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Over $200</span>
              </label>
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">Size</h3>
            <div className="grid grid-cols-3 gap-2">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  className="border border-gray-300 rounded py-2 text-sm hover:border-[#8A6DFF] transition-colors"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">Color</h3>
            <div className="grid grid-cols-6 gap-2">
              {['#000000', '#FFFFFF', '#1A1A1A', '#8A6DFF', '#10B981', '#EF4444'].map((color) => (
                <button
                  key={color}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-[#8A6DFF] transition-colors"
                  style={{ backgroundColor: color }}
                  aria-label={`Filter by ${color}`}
                />
              ))}
            </div>
          </div>

          {/* Sustainability */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">Sustainability</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Organic</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Recycled</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Vegan</span>
              </label>
            </div>
          </div>

          {/* Apply Button (Mobile) */}
          <button
            onClick={onClose}
            className="lg:hidden w-full bg-[#8A6DFF] text-white py-3 rounded-lg font-semibold hover:bg-[#7C61E8] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </aside>
    </>
  )
}