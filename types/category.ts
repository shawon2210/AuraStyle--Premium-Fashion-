export interface CategoryMeta {
  id: string
  name: string
  path: string
  parent?: string
  heroImage?: string
  heroDescriptor?: string
  saleCount?: number
  itemCount?: number
  isNew?: boolean
  featuredProducts?: string[]
  children?: CategoryMeta[]
}

export interface FilterState {
  colors: string[]
  sizes: string[]
  minPrice: number
  maxPrice: number
  sustainability: string[]
  minRating?: number
  searchQuery?: string
}

export interface CategoryPageProps {
  categoryPath: string[]
  categoryMeta?: CategoryMeta
  subcategories?: CategoryMeta[]
}
