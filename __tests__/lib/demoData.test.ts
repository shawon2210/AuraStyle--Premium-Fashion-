import { DEMO_PRODUCTS, getProductsByCategoryPath } from '../../lib/demoData';

describe('DEMO_PRODUCTS', () => {
  it('should load products from demo_products.json', () => {
    expect(DEMO_PRODUCTS).toBeInstanceOf(Array);
    expect(DEMO_PRODUCTS.length).toBeGreaterThan(0);
    // Check if a sample product has expected properties
    const sampleProduct = DEMO_PRODUCTS[0];
    expect(sampleProduct).toHaveProperty('id');
    expect(sampleProduct).toHaveProperty('name');
    expect(sampleProduct).toHaveProperty('category');
    expect(sampleProduct).toHaveProperty('price');
  });
});

describe('getProductsByCategoryPath', () => {
  it('should return all products if no pathSegments are provided', () => {
    const products = getProductsByCategoryPath();
    expect(products).toEqual(DEMO_PRODUCTS);
  });

  it('should return products filtered by a single category', () => {
    const category = 'women';
    const products = getProductsByCategoryPath([category]);
    expect(products.every(p => p.category.toLowerCase() === category)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  it('should return products filtered by category and subcategory', () => {
    const category = 'women';
    const subcategory = 'dresses';
    const products = getProductsByCategoryPath([category, subcategory]);
    expect(products.every(p => 
      p.category.toLowerCase() === category && 
      p.subcategory?.toLowerCase() === subcategory
    )).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  it('should return an empty array if no products match the category path', () => {
    const products = getProductsByCategoryPath(['nonexistent', 'category']);
    expect(products).toEqual([]);
  });

  it('should handle mixed case category paths correctly', () => {
    const category = 'WoMeN';
    const products = getProductsByCategoryPath([category]);
    expect(products.every(p => p.category.toLowerCase() === category.toLowerCase())).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });
});
