"use client";
import React from 'react'
import type { Product } from '../../types/index'
import useCart from '../../hooks/useCart'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import productToCartItem from '@/lib/adapters/cartAdapter'
import useToastStore from '@/store/toastStore'

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  const resolvePrice = (p: any) => {
    if (p == null) return 0
    if (typeof p === 'number') return p
    if (typeof p === 'object') return (p.sale ?? p.regular) as number
    return 0
  }

  const price = resolvePrice((product as any).price ?? (product as any).price_amount)
  const { addItem, openMini } = useCart()
  const addToast = useToastStore((s) => s.addToast)

  const onQuickAdd = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation() }
    const cartItem = productToCartItem(product as any, { qty: 1 })
    addItem(cartItem)
    openMini()
    try { addToast({ title: 'Added to cart', message: `${product.name} added.`, type: 'success', duration: 3000 }) } catch(e) {}
  }

  return (
    <div className="m-2 group px-10 py-5 bg-white/10 dark:bg-white/5 rounded-lg flex flex-col items-center justify-center gap-2 relative after:absolute after:h-full after:bg-gradient-to-r after:from-purple-500 after:via-pink-500 after:to-purple-500 z-20 shadow-lg after:-z-20 after:w-full after:inset-0 after:rounded-lg transition-all duration-300 hover:transition-all hover:duration-300 after:transition-all after:duration-500 after:hover:transition-all after:hover:duration-500 overflow-hidden cursor-pointer after:-translate-y-full after:hover:translate-y-0 [&_p]:delay-200 [&_p]:transition-all min-h-[400px] h-full">
      <div className="w-44 h-44 rounded-full flex-shrink-0">
        <Image
          src={(product as any)?.colors?.[0]?.images?.[0] ?? 'https://via.placeholder.com/600x800?text=No+Image'}
          alt={product.name}
          width={176}
          height={176}
          className="w-44 h-44 object-cover rounded-full"
        />
      </div>

      <p className="cardtxt font-semibold text-gray-200 group-hover:text-gray-700 text-xl text-center line-clamp-2 h-14">{product.name}</p>
      <p className="blueberry font-semibold text-gray-600 text-xs text-center line-clamp-1">{(product as any).category} Collection</p>

      <div className="ordernow flex justify-between items-center w-full">
        <p className="ordernow-text text-purple-400 group-hover:text-gray-800">${price.toFixed(2)}</p>
        <button
          onClick={onQuickAdd}
          className="btun4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full py-2 px-4 flex items-center gap-2 shadow-[10px_10px_150px_rgba(168,179,115,0.4)] hover:shadow-[10px_10px_200px_rgba(168,179,115,0.6)] transition-all duration-300"
        >
          <ShoppingBag className="w-4 h-4" />
          Order Now
        </button>
      </div>
    </div>
  )
}
