import { create } from 'zustand'

export type ToastType = 'info' | 'success' | 'error' | 'warning'

export type ToastAction = {
  label: string
  onClick?: () => void
}

export type Toast = {
  id: string
  title?: string
  message?: string
  type?: ToastType
  duration?: number
  action?: ToastAction
}

type ToastState = {
  toasts: Toast[]
  addToast: (t: Omit<Toast, 'id'>) => string
  removeToast: (id: string) => void
  clear: () => void
}

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  addToast: (t) => {
    const id = `toast_${Date.now()}_${Math.floor(Math.random() * 10000)}`
    const toast: Toast = { id, duration: 4000, ...t }
    set((s) => ({ toasts: [...s.toasts, toast] }))
    // auto-remove after duration
    try {
      const dur = toast.duration ?? 4000
      window.setTimeout(() => {
        get().removeToast(id)
      }, dur)
    } catch (e) {
      // window not available or other issue; ignore
    }
    return id
  },
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  clear: () => set({ toasts: [] }),
}))

export default useToastStore
