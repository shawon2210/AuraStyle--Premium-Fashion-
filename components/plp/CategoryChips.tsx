'use client'

import { useState } from 'react'

interface CategoryChipsProps {
  gender: 'Women' | 'Men'
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export default function CategoryChips({ gender, activeCategory, onCategoryChange }: CategoryChipsProps) {
  const categories = {
    Women: ['All', 'Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Activewear'],
    Men: ['All', 'Shirts', 'T-Shirts', 'Pants', 'Outerwear', 'Activewear']
  }

  const chips = categories[gender]

  return (
    <div className="border-b border-gray-200 bg-white sticky top-14 md:top-16 lg:top-18 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex space-x-2 overflow-x-auto py-4 scrollbar-hide">
          {chips.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
              aria-current={activeCategory === category ? 'true' : undefined}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm md:text-base font-medium whitespace-nowrap transition transform will-change-transform min-h-[44px] sm:min-h-[48px] ${
                activeCategory === category
                  ? 'bg-[#8A6DFF] text-white shadow-lg scale-105 ring-2 ring-[#6C5BFF]'
                  : 'bg-gray-100 text-[#1A1A1A] hover:bg-gray-200'
              }`}
            >
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}