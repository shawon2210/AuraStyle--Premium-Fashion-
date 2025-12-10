'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X, ShoppingBag, ArrowRight, Truck, Shield, RefreshCw, Sparkles, ChevronRight, Heart, Tag, Gift, CreditCard, Lock, Package } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

export default function CartPage() {
  const { items, updateQty, removeItem, getItemCount } = useCartStore()
  const [promoCode, setPromoCode] = useState('')
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [promoError, setPromoError] = useState('')
  const [promoSuccess, setPromoSuccess] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)
  const [isApplyingPromo, setIsApplyingPromo] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const subtotal = items.reduce((total, item) => {
    const price = (item.sale_price ?? item.price) as number
    return total + price * item.qty
  }, 0)
  const bundleDiscount = 0
  const shipping = subtotal > 100 ? 0 : 12
  const tax = (subtotal - bundleDiscount - promoDiscount) * 0.08
  const total = subtotal - bundleDiscount - promoDiscount + shipping + tax
  
  const freeShippingThreshold = 100
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100)

  const applyPromoCode = async () => {
    setPromoError('')
    setPromoSuccess('')
    setIsApplyingPromo(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))
    
    if (promoCode.toLowerCase() === 'welcome10') {
      setPromoDiscount(subtotal * 0.1)
      setPromoSuccess('10% discount applied!')
    } else if (promoCode.toLowerCase() === 'save20') {
      setPromoDiscount(subtotal * 0.2)
      setPromoSuccess('20% discount applied!')
    } else {
      setPromoError('Invalid promo code')
      setPromoDiscount(0)
    }
    setIsApplyingPromo(false)
  }

  if (items.length === 0) {
    return <EmptyCart />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
      </div>
      
      {/* Breadcrumb */}
      <div className="relative z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-white font-medium">Shopping Cart</span>
          </nav>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Header */}
        <div className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 mb-8 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </span>
              Shopping Cart
            </h1>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-2">{getItemCount()} items in your cart</p>
          </div>
          <Link 
            href="/catalog" 
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-all"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Free Shipping Progress */}
        <div className={`mb-8 p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl border border-purple-100 dark:border-purple-800/30 transition-all duration-700 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {remainingForFreeShipping > 0 ? (
            <>
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 mb-3">
                <Truck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span>Add <span className="font-bold text-purple-600 dark:text-purple-400">${remainingForFreeShipping.toFixed(2)}</span> more for <span className="font-bold">FREE shipping!</span></span>
              </div>
              <div className="h-3 bg-white dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                  style={{ width: `${freeShippingProgress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-shimmer-slow" />
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3 text-green-600 dark:text-green-400 font-medium">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-lg">🎉 You've unlocked FREE shipping!</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={item.sku}
                className={`transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CartItem
                  item={item}
                  onUpdateQuantity={(sku, _, __, q) => updateQty(sku, q)}
                  onRemove={(sku) => removeItem(sku)}
                />
              </div>
            ))}
            
            {/* Recommended Products Placeholder */}
            <div className={`mt-8 p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${items.length * 100 + 200}ms` }}>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                You might also like
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="group">
                    <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-xl mb-2 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="h-3 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700 rounded mt-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className={`bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 sticky top-24 transition-all duration-700 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal ({getItemCount()} items)</span>
                  <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                
                {bundleDiscount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span className="flex items-center gap-1"><Tag className="w-4 h-4" /> Bundle Discount</span>
                    <span>-${bundleDiscount.toFixed(2)}</span>
                  </div>
                )}
                
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400 animate-fade-in">
                    <span className="flex items-center gap-1"><Tag className="w-4 h-4" /> Promo Discount</span>
                    <span>-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Truck className="w-4 h-4" /> Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 dark:text-green-400 font-medium' : 'text-gray-900 dark:text-white'}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Estimated Tax</span>
                  <span className="text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-transparent rounded-xl text-sm sm:text-base text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-gray-900 transition-all"
                  />
                  <button
                    onClick={applyPromoCode}
                    disabled={isApplyingPromo || !promoCode}
                    className="px-5 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm sm:text-base rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px]"
                  >
                    {isApplyingPromo ? (
                      <svg className="w-5 h-5 animate-spin mx-auto" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    ) : 'Apply'}
                  </button>
                </div>
                {promoError && (
                  <p className="text-sm text-red-500 mt-2 flex items-center gap-1 animate-fade-in">
                    <X className="w-4 h-4" /> {promoError}
                  </p>
                )}
                {promoSuccess && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center gap-1 animate-fade-in">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {promoSuccess}
                  </p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Try: WELCOME10, SAVE20
                </p>
              </div>

              {/* Checkout Button */}
              <button className="group w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-3 relative overflow-hidden">
                <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <Lock className="w-5 h-5" />
                <span>Secure Checkout</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Payment Methods */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-500">Visa, Mastercard, Amex, PayPal</span>
              </div>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Shield, label: 'Secure Payment', color: 'text-green-600 dark:text-green-400' },
                    { icon: Truck, label: 'Fast Delivery', color: 'text-blue-600 dark:text-blue-400' },
                    { icon: RefreshCw, label: 'Easy Returns', color: 'text-purple-600 dark:text-purple-400' },
                  ].map((badge) => (
                    <div key={badge.label} className="text-center group">
                      <div className={`w-10 h-10 mx-auto mb-2 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${badge.color} group-hover:scale-110 transition-transform`}>
                        <badge.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartItem({ item, onUpdateQuantity, onRemove }: { item: any; onUpdateQuantity: (productId: string, colorName: string, size: string, quantity: number) => void; onRemove: (productId: string) => void }) {
  const price = (item.sale_price ?? item.price) as number
  const originalPrice = item.price as number
  const maxStock = 999
  const [isRemoving, setIsRemoving] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const handleRemove = () => {
    setIsRemoving(true)
    setTimeout(() => onRemove(item.sku), 300)
  }

  const handleQuantityChange = async (newQty: number) => {
    setIsUpdating(true)
    await new Promise(resolve => setTimeout(resolve, 150))
    onUpdateQuantity(item.sku, '', '', newQty)
    setIsUpdating(false)
  }

  return (
    <div className={`group bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-4 sm:p-6 transition-all duration-300 hover:shadow-xl ${isRemoving ? 'opacity-0 scale-95 translate-x-8' : ''}`}>
      <div className="flex gap-4 sm:gap-6">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <Link href={`/product/${item.id || item.sku}`} className="block">
            <div className="w-24 h-28 sm:w-32 sm:h-36 relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 group-hover:shadow-lg transition-shadow">
              <Image
                src={item.image ?? ''}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 96px, 128px"
              />
              {item.sale_price && (
                <div className="absolute top-2 left-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-md">
                  SALE
                </div>
              )}
            </div>
          </Link>
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Link href={`/product/${item.id || item.sku}`}>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">
                  {item.name}
                </h3>
              </Link>
              <div className="flex flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                {item.size && (
                  <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg font-medium">
                    Size: {item.size}
                  </span>
                )}
                {item.color && (
                  <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg font-medium flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-gradient-to-r from-gray-400 to-gray-500" />
                    {item.color}
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  ${price.toFixed(2)}
                </p>
                {item.sale_price && (
                  <p className="text-sm text-gray-400 line-through">${originalPrice.toFixed(2)}</p>
                )}
              </div>
            </div>
            
            {/* Remove Button */}
            <button
              onClick={handleRemove}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all duration-300 group/remove"
              aria-label="Remove item"
            >
              <X className="w-5 h-5 group-hover/remove:rotate-90 transition-transform" />
            </button>
          </div>

          {/* Quantity Controls & Wishlist */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => handleQuantityChange(Math.max(1, item.qty - 1))}
                disabled={item.qty <= 1 || isUpdating}
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className={`w-12 text-center font-bold text-gray-900 dark:text-white transition-all ${isUpdating ? 'opacity-50 scale-95' : ''}`}>
                {item.qty}
              </span>
              <button
                onClick={() => handleQuantityChange(Math.min(maxStock, item.qty + 1))}
                disabled={item.qty >= maxStock || isUpdating}
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="group/wish flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors">
                <Heart className="w-4 h-4 group-hover/wish:fill-red-500 transition-all" />
                <span className="hidden sm:inline">Save</span>
              </button>
              <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ${(price * item.qty).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function EmptyCart() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '-3s' }} />
      </div>
      
      <div className={`relative z-10 text-center max-w-lg mx-auto transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/40 dark:to-blue-900/40 rounded-3xl flex items-center justify-center mx-auto mb-8 animate-float shadow-xl">
          <ShoppingBag className="w-16 h-16 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Your cart is <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">empty</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
          Looks like you haven't added anything to your cart yet. Discover our latest collections and find something you'll love!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/catalog"
            className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            Start Shopping
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/deals"
            className="group inline-flex items-center justify-center gap-2 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-bold hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300"
          >
            <Sparkles className="w-5 h-5" />
            View Deals
          </Link>
        </div>
        
        {/* Quick categories */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Popular Categories</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Women', 'Men', 'Kids', 'Accessories'].map((cat) => (
              <Link
                key={cat}
                href={`/${cat.toLowerCase()}`}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 transition-all"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}