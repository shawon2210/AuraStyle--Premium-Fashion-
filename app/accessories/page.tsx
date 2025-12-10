import { Suspense } from 'react'
import CatalogShell from '@/components/PLP/CatalogShell'
import { ProductGridSkeleton } from '@/components/ProductSkeleton'
import { DEMO_PRODUCTS } from '@/lib/demoData'

export const metadata = {
  title: "Accessories Collection | AuraStyle",
  description: "Complete your look with our curated collection of accessories. Shop bags, jewelry, and sustainable accessories."
}

export default function AccessoriesPage() {
  // Filter products for accessories category
  const accessoriesProducts = DEMO_PRODUCTS.filter((p) => {
    return Boolean(
      (p.category && p.category.toLowerCase() === 'accessories') ||
      (p.subcategory && p.subcategory.toLowerCase() === 'accessories')
    )
  })
  
  return (
    <Suspense fallback={<ProductGridSkeleton count={8} />}>
      <CatalogShell
        initialProducts={accessoriesProducts}
        allProducts={accessoriesProducts}
        categoryPath={['accessories']}
      />
    </Suspense>
  )
}