import React, { Suspense } from 'react'
import CatalogShell from '../../components/PLP/CatalogShell'
import { DEMO_PRODUCTS, getProductsByCategoryPath } from '../../lib/demoData'
import type { Product } from '../../types/index'

export default function Page() {
  const categoryPath: string[] = []
  const initialProducts: Product[] = getProductsByCategoryPath(categoryPath)

  return (
    <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading catalog…</div>}>
      <CatalogShell initialProducts={initialProducts} allProducts={DEMO_PRODUCTS} categoryPath={categoryPath} />
    </Suspense>
  )
}
