import type { Product } from '@/types'
import type { CategoryMeta, FilterState } from '@/types/category'
import categoriesData from '@/data/categories.json'

/**
 * Get category metadata by path
 */
export function getCategoryByPath(path: string): CategoryMeta | null {
  const categories = categoriesData as CategoryMeta[]
  
  // Handle root categories
  const rootCategory = categories.find(cat => cat.path === path)
  if (rootCategory) return rootCategory
  
  // Handle subcategories
  for (const category of categories) {
    if (category.children) {
      const subcat = category.children.find(sub => sub.path === path)
      if (subcat) return subcat
    }
  }
  
  return null
}

/**
 * Get subcategories for a given parent category
 */
export function getSubcategories(parentPath: string): CategoryMeta[] {
  const categories = categoriesData as CategoryMeta[]
  const parent = categories.find(cat => cat.path === parentPath)
  return parent?.children || []
}

/**
 * Generate dynamic page title from category path
 */
export function generateCategoryTitle(categoryPath: string[]): string {
  if (categoryPath.length === 0) return 'All Products'
  if (categoryPath.length === 1) {
    const category = categoryPath[0]
    return `${capitalizeFirst(category)}'s Collection`
  }
  
  // Multi-level: "Women's Dresses" or "Women's Midi Dresses"
  const parent = capitalizeFirst(categoryPath[0])
  const subcategories = categoryPath.slice(1).map(capitalizeFirst)
  return `${parent}'s ${subcategories.join(' ')}`
}

/**
 * Generate category breadcrumb path
 */
export function generateBreadcrumbs(categoryPath: string[]): Array<{ label: string; href: string }> {
  const breadcrumbs = [{ label: 'Home', href: '/' }]
  
  let currentPath = ''
  for (const segment of categoryPath) {
    currentPath += `/${segment}`
    breadcrumbs.push({
      label: capitalizeFirst(segment),
      href: currentPath
    })
  }
  
  return breadcrumbs
}

/**
 * Parse filter state from URL search params
 */
export function parseFiltersFromSearchParams(searchParams: URLSearchParams): FilterState {
  const colors = searchParams.getAll('color')
  const sizes = searchParams.getAll('size')
  const sustainability = searchParams.getAll('eco')
  const priceRange = searchParams.get('price')
  const rating = searchParams.get('rating')
  const searchQuery = searchParams.get('q')
  
  let minPrice = 0
  let maxPrice = 0
  if (priceRange) {
    const [min, max] = priceRange.split('-').map(Number)
    minPrice = min || 0
    maxPrice = max || 0
  }
  
  return {
    colors,
    sizes,
    minPrice,
    maxPrice,
    sustainability,
    minRating: rating ? Number(rating) : undefined,
    searchQuery: searchQuery || undefined
  }
}

/**
 * Encode filter state to URL search params
 */
export function encodeFiltersToSearchParams(filters: FilterState): string {
  const params = new URLSearchParams()
  
  filters.colors.forEach(color => params.append('color', color))
  filters.sizes.forEach(size => params.append('size', size))
  filters.sustainability.forEach(tag => params.append('eco', tag))
  
  if (filters.minPrice || filters.maxPrice) {
    params.set('price', `${filters.minPrice}-${filters.maxPrice}`)
  }
  
  if (filters.minRating) {
    params.set('rating', filters.minRating.toString())
  }
  
  if (filters.searchQuery) {
    params.set('q', filters.searchQuery)
  }
  
  return params.toString()
}

/**
 * Apply filters to product list (client-side filtering)
 */
export function applyFilters(products: Product[], filters: FilterState): Product[] {
  return products.filter(product => {
    // Color filter (OR logic)
    if (filters.colors.length > 0) {
      const hasColor = product.colors.some(c => 
        filters.colors.includes(c.name.toLowerCase())
      )
      if (!hasColor) return false
    }
    
    // Size filter (OR logic)
    if (filters.sizes.length > 0) {
      const hasSize = product.sizes.some(s => 
        filters.sizes.includes(s)
      )
      if (!hasSize) return false
    }
    
    // Price filter (range)
    const price = product.price.sale || product.price.regular
    if (filters.minPrice && price < filters.minPrice) return false
    if (filters.maxPrice && filters.maxPrice > 0 && price > filters.maxPrice) return false
    
    // Sustainability filter (OR logic)
    if (filters.sustainability.length > 0) {
      const tags = product.sustainabilityTags || []
      const hasSustainability = tags.some(tag =>
        filters.sustainability.includes(tag)
      )
      if (!hasSustainability) return false
    }
    
    // Rating filter (minimum threshold)
    if (filters.minRating && product.rating < filters.minRating) return false
    
    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const nameMatch = product.name.toLowerCase().includes(query)
      const categoryMatch = product.category.toLowerCase().includes(query)
      if (!nameMatch && !categoryMatch) return false
    }
    
    return true
  })
}

/**
 * Get available filter options from product set
 */
export function getAvailableFilterOptions(products: Product[]) {
  const colors = new Set<string>()
  const sizes = new Set<string>()
  const sustainabilityTags = new Set<string>()
  let minPrice = Infinity
  let maxPrice = 0
  
  products.forEach(product => {
    // Collect colors
    product.colors.forEach(color => colors.add(color.name))
    
    // Collect sizes
    product.sizes.forEach(size => sizes.add(size))
    
    // Collect sustainability tags
    if (product.sustainabilityTags) {
      product.sustainabilityTags.forEach(tag => sustainabilityTags.add(tag))
    }
    
    // Track price range
    const price = product.price.sale || product.price.regular
    minPrice = Math.min(minPrice, price)
    maxPrice = Math.max(maxPrice, price)
  })
  
  return {
    colors: Array.from(colors).sort(),
    sizes: Array.from(sizes),
    sustainabilityTags: Array.from(sustainabilityTags).sort(),
    minPrice: minPrice === Infinity ? 0 : minPrice,
    maxPrice
  }
}

/**
 * Count products matching each filter option
 */
export function getFilterCounts(products: Product[], currentFilters: FilterState) {
  const colorCounts: Record<string, number> = {}
  const sizeCounts: Record<string, number> = {}
  
  products.forEach(product => {
    // Count colors (excluding current color filter)
    product.colors.forEach(color => {
      const testFilters = { ...currentFilters, colors: [] }
      if (applyFilters([product], testFilters).length > 0) {
        colorCounts[color.name] = (colorCounts[color.name] || 0) + 1
      }
    })
    
    // Count sizes (excluding current size filter)
    product.sizes.forEach(size => {
      const testFilters = { ...currentFilters, sizes: [] }
      if (applyFilters([product], testFilters).length > 0) {
        sizeCounts[size] = (sizeCounts[size] || 0) + 1
      }
    })
  })
  
  return { colorCounts, sizeCounts }
}

// Helper function
function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
