import { Suspense } from 'react'
import CatalogShell from '@/components/PLP/CatalogShell'
import { ProductGridSkeleton } from '@/components/ProductSkeleton'
import { DEMO_PRODUCTS } from '@/lib/demoData'

export const metadata = {
  title: "Sustainable Collection | AuraStyle",
  description: "Shop our eco-friendly fashion collection made from organic and recycled materials. Conscious fashion for a better future."
}

export default function SustainableCollectionPage() {
  // Filter products for sustainable collection
  const sustainableProducts = DEMO_PRODUCTS.filter((p) => {
    return Boolean(
      (p.category && p.category.toLowerCase() === 'sustainable collection') ||
      (p.sustainabilityTags && p.sustainabilityTags.length > 0) ||
      (p.sustainability && typeof p.sustainability === 'string')
    )
  })
  
  return (
    <Suspense fallback={<ProductGridSkeleton count={8} />}>
      <CatalogShell
        initialProducts={sustainableProducts}
        allProducts={sustainableProducts}
        categoryPath={['sustainable-collection']}
      />
    </Suspense>
  )
}