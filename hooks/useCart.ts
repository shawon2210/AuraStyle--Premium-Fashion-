"use client"

import useCartStore from '../store/cartStore'

export function useCart() {
  const addItem = useCartStore((s) => s.addItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const openMini = useCartStore((s) => s.openMini)
  const closeMini = useCartStore((s) => s.closeMini)
  const getCount = useCartStore((s) => s.getItemCount)

  return { addItem, updateQty, removeItem, openMini, closeMini, getCount }
}

export default useCart
