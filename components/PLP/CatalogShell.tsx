"use client";
import React, { useMemo, useState } from 'react';
import type { Product } from '../../types/index';
import type { FilterState } from '../../types/category';
import FilterPanel from './FilterPanel';
import ProductGrid from './ProductGrid';
import Breadcrumbs from './Breadcrumbs';

type Props = {
  initialProducts: Product[];
  allProducts: Product[];
  categoryPath?: string[];
};

export default function CatalogShell({ initialProducts, allProducts, categoryPath = [] }: Props) {
  const [filters, setFilters] = useState<FilterState>({
    colors: [],
    sizes: [],
    minPrice: 0,
    maxPrice: 0,
    sustainability: [],
    minRating: undefined,
    searchQuery: undefined
  });

  // derive overall price bounds
  const { min, max } = useMemo(() => {
    const prices = allProducts.map(p => p.price.sale || p.price.regular);
    return {
      min: Math.min(...(prices.length ? prices : [0])),
      max: Math.max(...(prices.length ? prices : [0]))
    };
  }, [allProducts]);

  // apply client-side filters to the initialProducts
  const filtered = useMemo(() => {
    return initialProducts.filter(p => {
      // color filter (OR)
      if (filters.colors.length) {
        const hasColor = p.colors.some(c => filters.colors.includes(c.name.toLowerCase()));
        if (!hasColor) return false;
      }
      // size filter (OR)
      if (filters.sizes.length) {
        const hasSize = p.sizes.some(s => filters.sizes.includes(s));
        if (!hasSize) return false;
      }
      // price filter
      const price = p.price.sale || p.price.regular;
      if (filters.minPrice && price < filters.minPrice) return false;
      if (filters.maxPrice && filters.maxPrice > 0 && price > filters.maxPrice) return false;
      // sustainability filter
      if (filters.sustainability && filters.sustainability.length) {
        const hasSustainability = p.sustainabilityTags?.some(tag => 
          filters.sustainability.includes(tag)
        );
        if (!hasSustainability) return false;
      }
      return true;
    });
  }, [initialProducts, filters]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach(p => p.colors.forEach(c => set.add(c.name)));
    return Array.from(set);
  }, [allProducts]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach(p => p.sizes.forEach(s => set.add(s)));
    return Array.from(set);
  }, [allProducts]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <Breadcrumbs path={categoryPath} />
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="hidden lg:block lg:col-span-2">
            <FilterPanel
              products={allProducts}
              filters={filters}
              onChange={setFilters}
            />
          </aside>

          <main className="col-span-1 lg:col-span-10">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">Showing {filtered.length} of {initialProducts.length} items</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Sort: Featured</div>
            </div>
            <ProductGrid products={filtered} />
          </main>
        </div>
      </div>
    </div>
  );
}
