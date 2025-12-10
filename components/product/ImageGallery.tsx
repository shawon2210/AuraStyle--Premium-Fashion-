'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Color } from '@/types'

interface ImageGalleryProps {
  selectedColor?: Color | null
  productName: string
}

export default function ImageGallery({ selectedColor, productName }: ImageGalleryProps) {
  if (!selectedColor || !selectedColor.images || selectedColor.images.length === 0) {
    return (
      <div className="relative aspect-[3/4] sm:aspect-[4/5] bg-gray-100 rounded-lg" aria-hidden>
        <div className="w-full h-full flex items-center justify-center text-gray-400">No images available</div>
      </div>
    )
  }
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === selectedColor.images.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? selectedColor.images.length - 1 : prev - 1
    )
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[3/4] sm:aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden group">
        <Image
          src={selectedColor.images[currentImageIndex]}
          alt={`${productName} in ${selectedColor.name}`}
          fill
          className={`object-cover transition-transform duration-300 ${
            isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        
        {/* Navigation Arrows */}
        {selectedColor.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}

        {/* Image Counter - Mobile */}
        {selectedColor.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 py-1 rounded-full text-xs sm:hidden">
            {currentImageIndex + 1} / {selectedColor.images.length}
          </div>
        )}

        {/* 360° Badge */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-black/70 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">360°</span>
        </div>
      </div>

      {/* Thumbnails */}
      {selectedColor.images.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {selectedColor.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === currentImageIndex
                  ? 'border-accent shadow-sm scale-105'
                  : 'border-gray-200 hover:border-gray-300 hover:scale-102'
              }`}
            >
              <Image
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                width={80}
                height={96}
                className="w-full h-full object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}