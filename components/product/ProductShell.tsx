"use client"

import { useState } from 'react'
import ImageGallery from './ImageGallery'
import ProductInfo from './ProductInfo'
import type { Product, Color } from '@/types'

export default function ProductShell({ product }: { product: Product | any }) {
  const [selectedColor, setSelectedColor] = useState<Color | null>((product?.colors && product.colors[0]) ?? null)

  return (
    <>
      {/* Image Gallery */}
      <div className="order-1">
        <ImageGallery selectedColor={selectedColor} productName={product.name} />
      </div>

      {/* Product Info */}
      <div className="order-2">
        <ProductInfo product={product} selectedColor={selectedColor as any} onColorChange={(c: Color) => setSelectedColor(c)} />
      </div>
    </>
  )
}
