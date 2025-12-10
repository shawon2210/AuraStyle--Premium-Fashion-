"use client";
import React from 'react';
import type { Product } from '../../types/index';
import ProductCard from './ProductCard';

type Props = { products: Product[] };

export default function ProductGrid({ products }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
