"use client"
import { useEffect } from 'react'

// minimal focus trap: focus first focusable element on mount, restore focus on unmount
export function useSimpleFocusTrap(containerRef: React.RefObject<HTMLElement> | null, returnFocusTo?: HTMLElement | null) {
  useEffect(() => {
    const el = containerRef?.current
    const previous = document.activeElement as HTMLElement | null
    if (!el) return
    const focusable = el.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    if (focusable.length) focusable[0].focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        // close should be handled by caller
        ;(el as any).dispatchEvent(new CustomEvent('escape'))
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      try { if (returnFocusTo) returnFocusTo.focus() } catch(e) {}
      try { if (previous) previous.focus() } catch(e) {}
    }
  }, [containerRef, returnFocusTo])
}
