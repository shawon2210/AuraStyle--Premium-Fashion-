'use client'

import Link from 'next/link'
// Using inline SVG instead of lucide-react
const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
  </svg>
)
import { useSearchParams } from 'next/navigation'

interface BreadcrumbsProps {
  path?: string[]
}

export default function Breadcrumbs({ path = [] }: BreadcrumbsProps) {
  const searchParams = useSearchParams()
  const queryString = searchParams.toString()
  
  // Build hierarchical breadcrumb links
  const breadcrumbs = [
    { label: 'Home', href: '/' }
  ]
  
  let currentPath = ''
  for (let i = 0; i < path.length; i++) {
    currentPath += `/${path[i]}`
    breadcrumbs.push({
      label: capitalizeFirst(path[i]),
      href: queryString ? `${currentPath}?${queryString}` : currentPath
    })
  }
  
  // Mobile: Show back button to parent category
  const parentHref = breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2].href : '/'
  
  return (
    <>
      {/* Desktop: Full breadcrumb path */}
      <nav 
        className="hidden md:block text-sm mb-4" 
        aria-label="Breadcrumb navigation"
      >
        <ol className="flex items-center gap-2">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1
            
            return (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight className="w-4 h-4 text-gray-400" aria-hidden="true" />
                )}
                {isLast ? (
                  <span className="font-medium text-gray-900" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <Link 
                    href={crumb.href}
                    className="text-gray-600 hover:text-primary hover:underline transition-colors"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      
      {/* Mobile: Back button to parent */}
      {path.length > 0 && (
        <nav className="md:hidden mb-4" aria-label="Back navigation">
          <Link 
            href={parentHref}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2].label : 'Home'}</span>
          </Link>
        </nav>
      )}
    </>
  )
}

function capitalizeFirst(str: string): string {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
