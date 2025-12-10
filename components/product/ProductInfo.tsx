'use client'

import { useEffect, useState } from 'react'
import { Star, Heart, Share2, Minus, Plus } from 'lucide-react'
import { Product, Color } from '@/types'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import productToCartItem from '@/lib/adapters/cartAdapter'
import useToastStore from '@/store/toastStore'

interface ProductInfoProps {
  product: Product
  selectedColor: Color
  onColorChange: (color: Color) => void
}

export default function ProductInfo({ product, selectedColor, onColorChange }: ProductInfoProps) {
  // default to first size when available so users who don't choose still have a selection
  const [selectedSize, setSelectedSize] = useState<string>((product.sizes && product.sizes[0]) ?? '')
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const addItem = useCartStore(state => state.addItem)
  const router = useRouter()

  // Wishlist persisted in localStorage
  const [wishlisted, setWishlisted] = useState(false)
  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('aura_wishlist_v1') : null
      if (!raw) return
      const list = JSON.parse(raw) as string[]
      setWishlisted(list.includes(product.id))
    } catch (e) {
      // ignore
    }
  }, [product.id])

  const toggleWishlist = () => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('aura_wishlist_v1') : null
      const list = raw ? (JSON.parse(raw) as string[]) : []
      const next = list.includes(product.id) ? list.filter(i => i !== product.id) : [...list, product.id]
      if (typeof window !== 'undefined') window.localStorage.setItem('aura_wishlist_v1', JSON.stringify(next))
      setWishlisted(next.includes(product.id))
    } catch (e) {
      // ignore
    }
  }

  const addToast = useToastStore((s) => s.addToast)

  // Support legacy numeric price or object shape { regular, sale }
  const priceField: any = (product as any).price
  let salePrice: number | null = null
  let regularPrice = 0

  if (typeof priceField === 'number') {
    regularPrice = priceField
  } else if (priceField && typeof priceField === 'object') {
    salePrice = priceField.sale ?? null
    regularPrice = priceField.regular ?? 0
  }

  const discount = salePrice && regularPrice > 0 ? Math.round(((regularPrice - salePrice) / regularPrice) * 100) : 0

  const handleAddToCart = async () => {
  // ensure we have a size selected; if not, pick the first available size as a fallback
  const sizeToUse = selectedSize || (product.sizes && product.sizes[0])
  if (!sizeToUse) return
    
    setIsAddingToCart(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))

    // Normalize product -> cart item and add to store
  const colorToUse = selectedColor && (selectedColor.name ? selectedColor : product.colors && product.colors[0])
    const cartItem = productToCartItem(product as any, { color: colorToUse, size: sizeToUse, qty: quantity })
    // add normalized cart item to shared cart store
    addItem(cartItem as any)
    setIsAddingToCart(false)
    // show global toast with action to view cart
    addToast({
      title: 'Added to cart',
      message: `${product.name} • ${selectedColor?.name ?? ''} • ${sizeToUse}`,
      type: 'success',
      duration: 4000,
      action: {
        label: 'View Cart',
        onClick: () => router.push('/cart'),
      },
    })
  }

  const canAddToCart = selectedSize && !isAddingToCart
  const maxStock = selectedSize ? product.stock[selectedSize] || 0 : 0

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Product Name & Rating */}
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary mb-2 sm:mb-3 leading-tight">
          {product.name}
        </h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="ml-2 text-xs sm:text-sm text-text-secondary">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Price & Flash Sale */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {salePrice ? (
            <>
              <span className="text-2xl sm:text-3xl font-bold text-primary">${salePrice}</span>
              <span className="text-lg sm:text-xl text-text-secondary line-through">${regularPrice}</span>
              <span className="bg-error text-white px-2 py-1 rounded text-xs sm:text-sm font-medium">
                {discount}% OFF
              </span>
            </>
          ) : (
            <span className="text-2xl sm:text-3xl font-bold text-primary">${regularPrice}</span>
          )}
        </div>
        
        {product.isFlashSale && (
          <div className="flex items-center space-x-2 text-error">
            <span className="text-xs sm:text-sm font-medium">
              ⚡ Flash Sale - ends in 2h 34m
            </span>
          </div>
        )}
      </div>

      {/* Color Selector */}
      <div>
        <h3 className="text-sm font-medium text-primary mb-3">
          Color: <span className="font-normal">{selectedColor?.name ?? 'Default'}</span>
        </h3>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {(product.colors || []).map((color) => (
            <button
              key={color.name}
              onClick={() => onColorChange(color)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all duration-200 ${
                selectedColor?.name === color.name
                  ? 'border-accent scale-110 shadow-md'
                  : 'border-gray-300 hover:border-gray-400 hover:scale-105'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-primary">Size</h3>
          <button className="text-xs sm:text-sm text-accent hover:underline">Size Guide</button>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {product.sizes.map((size) => {
            const stock = product.stock[size] || 0
            const isAvailable = stock > 0
            
            return (
              <button
                key={size}
                onClick={() => isAvailable && setSelectedSize(size)}
                disabled={!isAvailable}
                className={`h-10 sm:h-12 border rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                  selectedSize === size
                    ? 'border-accent bg-accent text-white shadow-sm'
                    : isAvailable
                    ? 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    : 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Quantity Selector */}
      <div>
        <h3 className="text-sm font-medium text-primary mb-3">Quantity</h3>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-9 h-9 sm:w-10 sm:h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <span className="w-10 sm:w-12 text-center font-medium text-sm sm:text-base">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
            disabled={quantity >= maxStock}
            className="w-9 h-9 sm:w-10 sm:h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
        {selectedSize && maxStock <= 5 && (
          <p className="text-xs sm:text-sm text-warning mt-2" role="status" aria-live="polite">Only {maxStock} left in stock</p>
        )}
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!canAddToCart}
        className={`w-full h-12 sm:h-14 rounded-lg font-semibold text-base sm:text-lg transition-all duration-200 ${
          canAddToCart
            ? 'bg-primary text-white hover:bg-gray-800 active:bg-gray-900'
            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        }`}
      >
        {isAddingToCart ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Adding...</span>
          </div>
        ) : (
          'Add to Cart'
        )}
      </button>

      {/* Secondary Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button onClick={toggleWishlist} aria-pressed={wishlisted} className={`flex-1 h-10 sm:h-12 border border-gray-300 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 transition-colors text-sm sm:text-base ${wishlisted ? 'bg-accent text-white' : ''}`}>
          <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>{wishlisted ? 'Saved' : 'Save for Later'}</span>
        </button>
        <button onClick={async () => {
          try {
            if ((navigator as any).share) {
              await (navigator as any).share({ title: product.name, text: product.name, url: window.location.href })
            } else {
              await navigator.clipboard.writeText(window.location.href)
              addToast({ message: 'Link copied to clipboard', type: 'info', duration: 2500 })
            }
          } catch (e) {
            addToast({ message: 'Unable to share', type: 'error', duration: 2500 })
          }
        }} className="flex-1 h-10 sm:h-12 border border-gray-300 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 transition-colors text-sm sm:text-base">
          <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Share</span>
        </button>
      </div>
      {/* Global toasts are handled by the root Toaster */}
    </div>
  )
}