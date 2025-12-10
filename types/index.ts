export interface Product {
  id: string
  name: string
  category: string
  subcategory: string
  price: {
    regular: number
    sale: number | null
    currency: string
  }
  colors: Color[]
  sizes: string[]
  stock: Record<string, number>
  rating: number
  reviewCount: number
  isFlashSale: boolean
  isLowStock: boolean
  sustainability: {
    materials: string[]
    certifications: string[]
  }
  // Deal-specific properties
  saleEndsAt?: string
  isNew?: boolean
  createdAt: string
  salesRank?: number
  bundleEligible?: boolean
  isFeaturedDeal?: boolean
  sustainabilityTags?: string[]
}

export interface Color {
  name: string
  hex: string
  images: string[]
}

export interface CartItem {
  // Normalized cart item shape used throughout the store
  id?: string
  sku: string
  name: string
  price: number
  sale_price?: number | null
  qty: number
  color?: string
  size?: string
  image?: string
}

export interface CartState {
  items: CartItem[]
  // add a normalized cart item
  addItem: (item: CartItem) => void
  // update quantity by sku
  updateQty: (sku: string, qty: number) => void
  // remove by sku
  removeItem: (sku: string) => void
  // undo last removal (if any)
  undoRemove: () => void
  // clear all items
  clear: () => void
  // open/close mini-cart UI
  openMini: () => void
  closeMini: () => void
  miniOpen?: boolean
  lastRemoved?: CartItem | null
  // persistence helpers
  hydrate: () => void
  // totals
  getItemCount: () => number
  getTotal: () => number
}