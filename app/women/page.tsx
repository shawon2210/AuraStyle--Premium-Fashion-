import { Suspense } from 'react'
import CatalogShell from '@/components/PLP/CatalogShell'
import { ProductGridSkeleton } from '@/components/ProductSkeleton'
import { DEMO_PRODUCTS } from '@/lib/demoData'
import { getCategoryByPath, getSubcategories } from '@/lib/categoryUtils'
import type { Product } from '@/types/index'

export const metadata = {
  title: "Women's Collection | AuraStyle",
  description: "Discover our curated collection of women's fashion. Shop dresses, tops, bottoms, and outerwear with conscious, minimalist style."
}

export default function WomenPage() {
  // Filter products for women's category
  const womenProducts = DEMO_PRODUCTS.filter((p) => {
    const cat = (p.category || '').toLowerCase()
    return cat === 'women'
  })
  
  // Get category metadata
  const categoryMeta = getCategoryByPath('/women')
  const subcategories = getSubcategories('/women')
  
  return (
    <Suspense fallback={<ProductGridSkeleton count={8} />}>
      <CatalogShell
        initialProducts={womenProducts}
        allProducts={womenProducts}
        categoryPath={['women']}
      />
    </Suspense>
  )
}