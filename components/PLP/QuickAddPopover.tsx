"use client"

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
// Using inline SVG instead of lucide-react
const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const Minus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
  </svg>
)

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m7-7H5" />
  </svg>
)
import productToCartItem from '../../lib/adapters/cartAdapter'
import useCart from '../../hooks/useCart'
import type { Product } from '../../types/index'

type Props = {
  product: Product
  anchorRef?: React.RefObject<HTMLElement>
  onClose?: () => void
}

export default function QuickAddPopover({ product, anchorRef, onClose }: Props) {
  const [qty, setQty] = useState(1)
  const { addItem, openMini } = useCart()
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const [selectedColor, setSelectedColor] = useState<any>(
    (product as any).colors && (product as any).colors[0] ? (product as any).colors[0] : null
  )
  const [selectedSize, setSelectedSize] = useState<string | null>(
    (product as any).sizes && (product as any).sizes[0] ? (product as any).sizes[0] : null
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // simple focus trap: move focus into dialog when opened
  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const prev = document.activeElement as HTMLElement | null
    el.focus()

    // compute a safe on-screen position for the popover
    const POP_WIDTH = 340
    const MARGIN = 8

    const computePos = () => {
      if (!anchorRef || !anchorRef.current) return
      const rect = anchorRef.current.getBoundingClientRect()

      // page-space coords
      const pageScrollX = window.scrollX
      const pageScrollY = window.scrollY

      // preferred: align popover's right edge to anchor's right edge
      let top = rect.top + pageScrollY + 8
      let left = rect.right + pageScrollX - POP_WIDTH

      // account for fixed header if present
      const headerEl = document.querySelector('header')
      const headerBottomPageY = headerEl ? headerEl.getBoundingClientRect().bottom + pageScrollY : 0
      const minTop = headerBottomPageY ? headerBottomPageY + MARGIN : pageScrollY + MARGIN

      // clamp left to viewport
      const viewportLeft = pageScrollX + MARGIN
      const viewportRight = pageScrollX + window.innerWidth - MARGIN
      left = Math.max(viewportLeft, Math.min(left, viewportRight - POP_WIDTH))

      // ensure it doesn't overlap the header
      top = Math.max(minTop, top)

      setPos({ top, left })

      // after render, measure and adjust if it would overflow vertically
      requestAnimationFrame(() => {
        const dlg = dialogRef.current
        if (!dlg) return
        const dRect = dlg.getBoundingClientRect()
        const popH = dRect.height
        const popW = dRect.width

        // recompute horizontal clamp using measured width
        const clampedLeft = Math.max(pageScrollX + MARGIN, Math.min(left, pageScrollX + window.innerWidth - popW - MARGIN))

        // try to keep popover fully on-screen vertically; if it would overflow bottom, try above anchor
        const pageViewportBottom = pageScrollY + window.innerHeight - MARGIN
        let adjustedTop = top
        if (top + popH > pageViewportBottom) {
          // place above the anchor if space allows
          const above = rect.top + pageScrollY - popH - MARGIN
          if (above >= minTop) adjustedTop = above
          else adjustedTop = Math.max(minTop, pageViewportBottom - popH)
        }

        if (adjustedTop !== top || clampedLeft !== left) {
          setPos({ top: adjustedTop, left: clampedLeft })
        }
      })
    }

    // initial compute
    computePos()
    // focus trap: keep Tab inside dialog
    const focusable = Array.from(
      el.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    )
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (focusable.length === 0) {
        e.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)

    // recompute pos on scroll/resize
    const recompute = () => {
      if (anchorRef && anchorRef.current) {
        // reuse same logic as initial compute
        const eventLike = true
        ;(computePos as any)()
      }
    }
    window.addEventListener('resize', recompute)
    window.addEventListener('scroll', recompute, true)

    return () => {
      prev?.focus()
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', recompute)
      window.removeEventListener('scroll', recompute, true)
    }
  }, [])

  const handleAdd = () => {
    const item = productToCartItem(product as any, { color: selectedColor ?? undefined, size: selectedSize ?? undefined, qty })
    addItem(item as any)
    openMini()
    onClose?.()
  }

  if (typeof window === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-40" key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div onClick={onClose} className="absolute inset-0 bg-black/30" aria-hidden />
      </motion.div>

      {/* Desktop popover */}
      <motion.div
        ref={dialogRef}
        key="popover"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick add ${product.name}`}
        className="hidden md:block fixed z-50 w-[340px] bg-background-light border border-border rounded-lg shadow-heavy focus:outline-none p-3"
        style={pos ? { left: pos.left, top: pos.top } : { right: 16, top: 80 }}
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="flex items-start">
          <div className="w-20 h-20 relative flex-shrink-0 rounded overflow-hidden bg-surface">
            <Image src={(product as any).image ?? ''} alt={product.name} fill className="object-cover" sizes="80px" />
          </div>
          <div className="ml-3 flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{product.category}</p>
              </div>
              <button onClick={onClose} aria-label="Close" className="text-text-secondary hover:text-primary ml-2 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Variant selectors */}
            <div className="mt-3 space-y-3">
              {/* Colors */}
              {(product as any).colors?.length > 0 && (
                <div>
                  <div className="text-xs text-text-muted mb-2">Color</div>
                  <div className="flex items-center gap-2">
                    {(product as any).colors.map((c: any) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c)}
                        title={c.name}
                        aria-pressed={selectedColor?.name === c.name}
                        className={`w-7 h-7 rounded-full border-2 focus:outline-none transition-all ${selectedColor?.name === c.name ? 'ring-2 ring-accent scale-110' : 'border-border hover:border-secondary'}`}
                        style={{ backgroundColor: c.hex ?? '#ddd' }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {(product as any).sizes?.length > 0 && (
                <div>
                  <div className="text-xs text-text-muted mb-2">Size</div>
                  <div className="flex flex-wrap gap-2">
                    {(product as any).sizes.map((s: string) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        aria-pressed={selectedSize === s}
                        className={`px-2 py-1 text-xs border rounded transition-colors ${selectedSize === s ? 'bg-button-accent text-primary border-accent' : 'bg-background-light border-border hover:border-secondary'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 border border-border rounded flex items-center justify-center hover:bg-surface transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <div className="font-medium">{qty}</div>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-8 h-8 border border-border rounded flex items-center justify-center hover:bg-surface transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>

                  <div className="ml-auto text-sm font-semibold text-text-primary">${(typeof (product as any).price === 'object' ? ((product as any).price?.sale || (product as any).price?.regular) : (product as any).price || 0).toFixed(2)}</div>
                </div>

                <button
                  onClick={handleAdd}
                  className="mt-3 w-full bg-button-accent text-primary py-2 rounded font-medium hover:bg-button-accent-hover active:bg-button-accent-active transition-colors"
                  disabled={!selectedSize && (product as any).sizes?.length > 0}
                >
                  Add {qty}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        <motion.div
          key="sheet"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick add ${product.name}`}
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-light border-t border-border rounded-t-lg shadow-heavy p-4"
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 200, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-20 h-20 relative rounded overflow-hidden bg-gray-100 flex-shrink-0">
              <Image src={(product as any).image ?? ''} alt={product.name} fill className="object-cover" sizes="80px" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.category}</p>
                </div>
                <button onClick={onClose} aria-label="Close" className="text-gray-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-3">
                {/* Mobile variant selectors */}
                {(product as any).colors?.length > 0 && (
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-2">Color</div>
                    <div className="flex items-center gap-2">
                      {(product as any).colors.map((c: any) => (
                        <button
                          key={c.name}
                          onClick={() => setSelectedColor(c)}
                          title={c.name}
                          aria-pressed={selectedColor?.name === c.name}
                          className={`w-8 h-8 rounded-full border-2 focus:outline-none ${selectedColor?.name === c.name ? 'ring-2 ring-accent' : 'border-gray-200'}`}
                          style={{ backgroundColor: c.hex ?? '#ddd' }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {(product as any).sizes?.length > 0 && (
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-2">Size</div>
                    <div className="flex flex-wrap gap-2">
                      {(product as any).sizes.map((s: string) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          aria-pressed={selectedSize === s}
                          className={`px-3 py-2 text-sm border rounded ${selectedSize === s ? 'bg-accent text-white' : 'bg-white'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 border rounded flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="font-medium text-lg">{qty}</div>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-10 h-10 border rounded flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <div className="ml-auto text-base font-semibold">${(typeof (product as any).price === 'object' ? ((product as any).price?.sale || (product as any).price?.regular) : (product as any).price || 0).toFixed(2)}</div>
                </div>

                <button
                  onClick={handleAdd}
                  className="mt-4 w-full bg-accent text-white py-3 rounded font-medium"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </AnimatePresence>,
    document.body
  )
}
