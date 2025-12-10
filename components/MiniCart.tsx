 'use client'

import { Fragment, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag, Sparkles, Trash2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

interface MiniCartProps {
  isOpen: boolean
  onClose: () => void
}

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
  const { items, updateQty, removeItem, getTotal, getItemCount } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [removingItem, setRemovingItem] = useState<string | null>(null)

  useEffect(() => {
    // trigger mount animation
    const t = setTimeout(() => setMounted(true), 10)
    return () => clearTimeout(t)
  }, [])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const handleRemove = (sku: string) => {
    setRemovingItem(sku)
    setTimeout(() => {
      removeItem(sku)
      setRemovingItem(null)
    }, 300)
  }

  if (!isOpen) return null

  const subtotal = getTotal()
  const freeShippingThreshold = 100
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100)

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop with blur */}
      <div 
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose} 
      />
      
      {/* Drawer */}
      <div 
        className={`absolute right-0 top-0 h-full w-full md:w-[440px] bg-white dark:bg-gray-900 shadow-2xl transform transition-all duration-500 ease-out ${mounted ? 'translate-x-0' : 'translate-x-full'}`} 
        style={{ zIndex: 60 }}
      >
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex h-full flex-col relative">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Your Cart
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">{getItemCount()} items</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="group p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              aria-label="Close cart"
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {items.length > 0 && (
            <div className="px-5 py-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-b border-gray-200 dark:border-gray-800">
              {remainingForFreeShipping > 0 ? (
                <>
                  <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-pulse" />
                    <span>Add <span className="font-bold text-purple-600 dark:text-purple-400">${remainingForFreeShipping.toFixed(2)}</span> more for free shipping!</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-medium">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>You've unlocked free shipping!</span>
                </div>
              )}
            </div>
          )}

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 animate-float">
                  <ShoppingBag className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">Your cart is empty</p>
                <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">Discover something you'll love</p>
                <button
                  onClick={onClose}
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                >
                  Start Shopping
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item, idx) => (
                  <div 
                    key={item.sku} 
                    className={`group flex gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 ${removingItem === item.sku ? 'opacity-0 scale-95 translate-x-4' : 'opacity-100'}`}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <div className="w-20 h-24 relative rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                      <Image
                        src={item.image ?? ''}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="80px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                        {item.color && <span className="flex items-center gap-1">{item.color}</span>}
                        {item.size && <span>• Size {item.size}</span>}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                          <button
                            onClick={() => updateQty(item.sku, Math.max(1, item.qty - 1))}
                            disabled={item.qty <= 1}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-gray-900 dark:text-white">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.sku, item.qty + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemove(item.sku)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-all"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-base font-bold text-gray-900 dark:text-white mt-2">
                        ${(((item.sale_price ?? item.price) as number) * item.qty).toFixed(2)}
                        {item.sale_price && (
                          <span className="ml-2 text-xs font-normal text-gray-400 line-through">
                            ${((item.price as number) * item.qty).toFixed(2)}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 dark:border-gray-800 p-5 bg-white dark:bg-gray-900 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span className="text-xl font-bold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Shipping & taxes calculated at checkout</p>
              
              <div className="space-y-3">
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="group block w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-center py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    View Cart
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <button
                  onClick={onClose}
                  className="block w-full border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-center py-3.5 rounded-xl font-semibold hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}