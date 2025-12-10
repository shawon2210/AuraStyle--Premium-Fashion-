import { Suspense } from 'react'
import CatalogShell from '@/components/PLP/CatalogShell'
import { ProductGridSkeleton } from '@/components/ProductSkeleton'
import { DEMO_PRODUCTS } from '@/lib/demoData'

export const metadata = {
  title: "Kids' Collection | AuraStyle",
  description: "Discover our curated collection of kids' fashion. Shop comfortable and playful clothing for girls, boys, and babies."
}

export default function KidsPage() {
  // Filter products for kids' category
  const kidsProducts = DEMO_PRODUCTS.filter((p) => {
    return Boolean(
      (p.category && p.category.toLowerCase() === 'kids') ||
      (p.subcategory && p.subcategory.toLowerCase() === 'kids')
    )
  })
  
  return (
    <Suspense fallback={<ProductGridSkeleton count={8} />}>
      <CatalogShell
        initialProducts={kidsProducts}
        allProducts={kidsProducts}
        categoryPath={['kids']}
      />
    </Suspense>
  )
}