import { create } from 'zustand'
import { CartState, CartItem } from '@/types'

type PendingRemoval = {
  item: CartItem
  timeoutId: number
}

const STORAGE_KEY = 'aura_cart_v1'

const store = create<CartState>((set, get) => {
  // local in-module pending removal so that undo can cancel timeout
  let pending: PendingRemoval | null = null

  const persist = (items: CartItem[]) => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
      }
    } catch (e) {
      // ignore
    }
  }

  const hydrate = () => {
    try {
      if (typeof window === 'undefined') return
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const items = JSON.parse(raw) as CartItem[]
      set({ items })
    } catch (e) {
      // ignore
    }
  }

  return {
    items: [],
    miniOpen: false,
    lastRemoved: null,
    addItem: (item) => {
      set((state) => {
        const existing = state.items.find((i) => i.sku === item.sku)
        let items
        if (existing) {
          items = state.items.map((i) =>
            i.sku === item.sku ? { ...i, qty: i.qty + item.qty } : i
          )
        } else {
          items = [...state.items, item]
        }
        persist(items)
        return { items, miniOpen: true }
      })
    },
    updateQty: (sku, qty) => {
      set((state) => {
        const items = state.items.map((i) => (i.sku === sku ? { ...i, qty } : i))
        persist(items)
        return { items }
      })
    },
    removeItem: (sku) => {
      set((state) => {
        const idx = state.items.findIndex((i) => i.sku === sku)
        if (idx === -1) return {}
        const item = state.items[idx]
        const items = state.items.filter((i) => i.sku !== sku)
        // set pending removal with undo timer
        if (pending) {
          clearTimeout(pending.timeoutId)
        }
        const timeoutId = window.setTimeout(() => {
          // finalize removal after 5s
          pending = null
          set({ lastRemoved: null })
        }, 5000)
        pending = { item, timeoutId }
        persist(items)
        return { items, lastRemoved: item }
      })
    },
    undoRemove: () => {
      if (!pending) return
      const { item, timeoutId } = pending
      clearTimeout(timeoutId)
      pending = null
      set((state) => {
        const items = [...state.items, item]
        persist(items)
        return { items, lastRemoved: null }
      })
    },
    clear: () => {
      set(() => {
        persist([])
        return { items: [] }
      })
    },
    openMini: () => set({ miniOpen: true }),
    closeMini: () => set({ miniOpen: false }),
    hydrate,
    getItemCount: () => get().items.reduce((s, i) => s + i.qty, 0),
    getTotal: () =>
      get()
        .items.reduce((sum, i) => sum + (i.sale_price ?? i.price) * i.qty, 0),
  }
})

// Persist on changes (client-only)
if (typeof window !== 'undefined') {
  store.subscribe((state) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch (e) {
      // ignore
    }
  })
}

export const useCartStore = store
export default store