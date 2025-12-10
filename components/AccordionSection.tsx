"use client"

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

export default function AccordionSection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left font-medium flex items-center justify-between hover:bg-gray-50 transition-colors text-sm sm:text-base"
      >
        <span className="pr-4">{title}</span>
        <ChevronRight
          className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-90' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-4 sm:px-6 pb-3 sm:pb-4 border-t border-gray-200 bg-gray-50/50">
          <div className="pt-3 sm:pt-4">{children}</div>
        </div>
      )}
    </div>
  )
}
