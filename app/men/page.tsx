import { Suspense } from 'react'
import CatalogShell from '@/components/PLP/CatalogShell'
import { ProductGridSkeleton } from '@/components/ProductSkeleton'
import { DEMO_PRODUCTS } from '@/lib/demoData'
import { getCategoryByPath, getSubcategories } from '@/lib/categoryUtils'
import type { Product } from '@/types/index'

export const metadata = {
  title: "Men's Collection | AuraStyle",
  description: "Discover our curated collection of men's fashion. Shop shirts, trousers, and outerwear with conscious, minimalist style."
}

export default function MenPage() {
  // Filter products for men's category
  const menProducts = DEMO_PRODUCTS.filter((p) => {
    const cat = (p.category || '').toLowerCase()
    return cat === 'men'
  })
  
  // Get category metadata
  const categoryMeta = getCategoryByPath('/men')
  const subcategories = getSubcategories('/men')
  
  return (
    <Suspense fallback={<ProductGridSkeleton count={8} />}>
      <CatalogShell
        initialProducts={menProducts}
        allProducts={menProducts}
        categoryPath={['men']}
      />
    </Suspense>
  )
}