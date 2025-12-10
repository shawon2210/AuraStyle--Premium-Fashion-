import React from 'react';
import CatalogShell from '../../../components/PLP/CatalogShell';
import { DEMO_PRODUCTS, getProductsByCategoryPath } from '../../../lib/demoData';
import type { Product } from '../../../types/index';

type Props = {
  params: { slug?: string[] };
  searchParams?: Record<string, string | string[]>;
};

export default function Page({ params }: Props) {
  const slug = params?.slug || [];
  const categoryPath = Array.isArray(slug) ? slug : [slug].filter(Boolean);

  // initial set: products matching the path (deepest match)
  const initialProducts: Product[] = getProductsByCategoryPath(categoryPath);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">{(categoryPath.length ? categoryPath.join(' / ') : 'All Products')}</h2>
        </div>

        <CatalogShell initialProducts={initialProducts} allProducts={DEMO_PRODUCTS} categoryPath={categoryPath} />
      </div>
    </div>
  );
}
