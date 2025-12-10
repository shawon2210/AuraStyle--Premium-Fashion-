'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
// Using inline SVG instead of lucide-react
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

const ChevronUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
)
import type { CategoryMeta } from '@/types/category'

interface SubcategoryAccordionProps {
  parentPath: string
  parentName: string
  subcategories: CategoryMeta[]
  activeSubcategory?: string
}

export default function SubcategoryAccordion({
  parentPath,
  parentName,
  subcategories,
  activeSubcategory
}: SubcategoryAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  const queryString = searchParams.toString()
  const appendQuery = (path: string) => queryString ? `${path}?${queryString}` : path
  
  // Find active subcategory name for button display
  const activeSubcategoryName = subcategories.find(
    sub => pathname === sub.path || activeSubcategory === sub.id
  )?.name
  
  return (
    <div className="mb-4 bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Accordion trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
        aria-controls="subcategory-list"
      >
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900">
            Browse Subcategories
          </span>
          {activeSubcategoryName && (
            <span className="text-xs text-gray-500 mt-0.5">
              Current: {activeSubcategoryName}
            </span>
          )}
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>
      
      {/* Accordion content */}
      {isOpen && (
        <div
          id="subcategory-list"
          className="border-t border-gray-200 bg-gray-50"
          role="navigation"
          aria-label="Subcategory navigation"
        >
          <ul className="py-2">
            {/* "All" option */}
            <li>
              <Link
                href={appendQuery(parentPath)}
                className={`
                  block px-4 py-2.5 text-sm transition-colors
                  ${!activeSubcategory
                    ? 'bg-primary-light text-primary font-medium border-l-4 border-primary'
                    : 'text-gray-700 hover:bg-white'
                  }
                `}
                onClick={() => setIsOpen(false)}
              >
                All {parentName}
              </Link>
            </li>
            
            {/* Subcategory links */}
            {subcategories.map((subcat) => {
              const isActive = pathname === subcat.path || activeSubcategory === subcat.id
              
              return (
                <li key={subcat.id}>
                  <Link
                    href={appendQuery(subcat.path)}
                    className={`
                      block px-4 py-2.5 text-sm transition-colors
                      ${isActive
                        ? 'bg-primary-light text-primary font-medium border-l-4 border-primary'
                        : 'text-gray-700 hover:bg-white'
                      }
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{subcat.name}</span>
                    {subcat.itemCount !== undefined && (
                      <span className="ml-2 text-xs text-gray-500">
                        ({subcat.itemCount})
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
