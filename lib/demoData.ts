import products from '../demo_products.json';
import type { Product } from '../types/index';

// Export typed demo products for server/client use. Cast via unknown to avoid direct JSON shape mismatch warnings.
export const DEMO_PRODUCTS: Product[] = (products as unknown as Product[]) || [];

export function getProductsByCategoryPath(pathSegments: string[] = []) {
  if (!pathSegments || pathSegments.length === 0) return DEMO_PRODUCTS;
  const normalized = pathSegments.map(s => s.toLowerCase());
  return DEMO_PRODUCTS.filter(p => {
    // Create category path from existing fields
    const categoryPath = [p.category, p.subcategory].filter(Boolean);
    return normalized.every((seg, idx) => {
      const val = (categoryPath[idx] || '').toLowerCase();
      return val === seg;
    });
  });
}
