"use client"
import React, { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import useCart from '@/hooks/useCart'
import productToCartItem from '@/lib/adapters/cartAdapter'
import { trackAddToCart } from '@/lib/analyticsClient'
import useToastStore from '@/store/toastStore'
import type { Product } from '@/types'

type Props = {
  product: Product | any
  index?: number
}

export default function ProductCardHome({ product, index }: Props) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  
  const salePrice = product?.price?.sale
  const regularPrice = product?.price?.regular
  const displayPrice = salePrice || regularPrice
  const { addItem, openMini } = useCart()
  const addToast = useToastStore((s) => s.addToast)

  const onQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const cartItem = productToCartItem(product, { qty: 1 })
    addItem(cartItem)
    openMini()
    try {
      trackAddToCart(cartItem)
    } catch (e) {}

    try {
      addToast({
        title: 'Added to cart',
        message: `${product.name} has been added to your cart.`,
        type: 'success',
        duration: 3500,
        action: {
          label: 'View Cart',
          onClick: () => {
            try {
              if (typeof window !== 'undefined') window.location.href = '/cart'
            } catch (e) {}
          },
        },
      })
    } catch (e) {}
  }

  return (
    <Link 
      href={`/product/${product.id}`}
      className="m-2 group px-10 py-5 bg-white/10 dark:bg-white/5 rounded-lg flex flex-col items-center justify-center gap-2 relative after:absolute after:h-full after:bg-gradient-to-r after:from-purple-500 after:via-pink-500 after:to-purple-500 z-20 shadow-lg after:-z-20 after:w-full after:inset-0 after:rounded-lg transition-all duration-300 hover:transition-all hover:duration-300 after:transition-all after:duration-500 after:hover:transition-all after:hover:duration-500 overflow-hidden cursor-pointer after:-translate-y-full after:hover:translate-y-0 [&_p]:delay-200 [&_p]:transition-all backdrop-blur-sm border border-white/20 dark:border-white/10 min-h-[400px] h-full"
      style={{ animationDelay: index ? `${index * 0.1}s` : '0s' }}
      aria-label={`View ${product.name}`}
    >
      {/* Product Image as circular icon */}
      <div 
        ref={cardRef}
        className="w-44 h-44 card1img aspect-square text-purple-500 group-hover:bg-gray-800 text-5xl rounded-full p-2 transition-all duration-300 group-hover:transition-all group-hover:duration-300 group-hover:-translate-y-2 mx-auto relative flex items-center justify-center flex-shrink-0"
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded-full animate-pulse" />
        )}
        <Image
          src={product.colors?.[0]?.images?.[0] ?? product.image ?? 'https://via.placeholder.com/200'}
          alt={product.name}
          fill
          className={`object-cover rounded-full transition-all duration-700 ease-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          sizes="176px"
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      {/* Product Name */}
      <p className="cardtxt font-semibold text-gray-800 dark:text-gray-200 tracking-wider group-hover:text-gray-900 dark:group-hover:text-gray-700 text-xl text-center line-clamp-2 h-14">
        {product.name}
      </p>

      {/* Product Description */}
      <p className="blueberry font-semibold text-gray-700 dark:text-gray-600 group-hover:text-gray-800 dark:group-hover:text-gray-700 text-xs text-center line-clamp-1">
        {product.category ? `${product.category} Collection` : 'Unique Collection'}
      </p>

      {/* Price and Order Button */}
      <div className="ordernow flex flex-row justify-between items-center w-full">
        <p className="ordernow-text text-purple-600 dark:text-purple-400 group-hover:text-gray-900 dark:group-hover:text-gray-800 font-semibold text-lg">
          ${displayPrice}
        </p>
        <button
          onClick={onQuickAdd}
          className="btun4 lg:inline-flex items-center gap-3 group-hover:bg-white/10 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:from-gray-100 group-hover:to-gray-100 text-white group-hover:text-gray-800 shadow-[10px_10px_150px_rgba(168,179,115,0.4)] group-hover:shadow-lg cursor-pointer py-2 px-4 text-sm font-semibold rounded-full butn transition-all duration-300"
        >
          <ShoppingBag className="w-4 h-4" />
          Order Now
        </button>
      </div>
    </Link>
  )
}
