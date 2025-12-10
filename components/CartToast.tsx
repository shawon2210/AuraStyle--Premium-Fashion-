"use client"

import React from 'react'
import useCartStore from '../store/cartStore'

export default function CartToast() {
  const lastRemoved = useCartStore((s) => s.lastRemoved)
  const undo = useCartStore((s) => s.undoRemove)

  if (!lastRemoved) return null

  return (
    <div className="fixed left-4 bottom-6 z-50 bg-neutral-900 text-white px-4 py-3 rounded shadow-lg">
      <div className="flex items-center gap-4">
        <div className="text-sm">Removed {lastRemoved.name}</div>
        <button className="text-sm underline" onClick={undo}>Undo</button>
      </div>
    </div>
  )
}
