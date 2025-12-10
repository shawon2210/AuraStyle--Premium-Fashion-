"use client"

import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useToastStore from '@/store/toastStore'

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  const remove = useToastStore((s) => s.removeToast)
  const liveRef = useRef<HTMLDivElement | null>(null)

  // Announce new toasts for screen readers by updating an aria-live region
  useEffect(() => {
    if (!liveRef.current) return
    const msgs = toasts.map((t) => (t.title ? `${t.title}: ${t.message ?? ''}` : t.message ?? '')).join('\n')
    liveRef.current.textContent = msgs
  }, [toasts])

  if (!toasts || toasts.length === 0) return (
    // keep the live region present for SRs
    <div aria-hidden="true">
      <div ref={liveRef} aria-live="polite" aria-atomic="true" className="sr-only"></div>
    </div>
  )

  return (
    <div className="fixed right-4 bottom-6 z-50 flex flex-col items-end gap-3">
      {/* visually-hidden live region for screen readers */}
      <div ref={liveRef} aria-live="polite" aria-atomic="true" className="sr-only" />

      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live={t.type === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
            className={`max-w-sm w-full bg-white border shadow-md rounded p-3 flex items-start gap-3 ${t.type === 'error' ? 'border-red-200' : ''}`}
          >
            <div className="flex-1">
              {t.title && <div className="font-medium text-sm">{t.title}</div>}
              {t.message && <div className="text-xs text-text-secondary">{t.message}</div>}
              {t.action && (
                <div className="mt-2">
                  <button
                    onClick={() => {
                      try {
                        t.action?.onClick?.()
                      } catch (e) {
                        // ignore
                      }
                      remove(t.id)
                    }}
                    className="text-sm underline"
                  >
                    {t.action.label}
                  </button>
                </div>
              )}
            </div>

            <div>
              <button onClick={() => remove(t.id)} className="text-sm text-gray-500">✕</button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
