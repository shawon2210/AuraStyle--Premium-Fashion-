import { DEMO_PRODUCTS, getProductsByCategoryPath } from '../lib/demoData';
import { useCartStore } from '../store/cartStore';

describe('Data Loading', () => {
  test('should load demo products', () => {
    expect(DEMO_PRODUCTS).toBeDefined();
    expect(Array.isArray(DEMO_PRODUCTS)).toBe(true);
    expect(DEMO_PRODUCTS.length).toBeGreaterThan(0);
  });

  test('should have valid product structure', () => {
    const product = DEMO_PRODUCTS[0];
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('category');
  });
});

describe('Category Filtering', () => {
  test('should return all products with empty path', () => {
    const result = getProductsByCategoryPath([]);
    expect(result.length).toBe(DEMO_PRODUCTS.length);
  });

  test('should filter by category', () => {
    const result = getProductsByCategoryPath(['women']);
    expect(result.length).toBeGreaterThan(0);
    result.forEach(p => {
      expect(p.category.toLowerCase()).toBe('women');
    });
  });
});

describe('Cart Store', () => {
  beforeEach(() => {
    useCartStore.getState().clear();
  });

  test('should add item to cart', () => {
    const item = {
      sku: 'TEST-001',
      name: 'Test Product',
      price: 100,
      qty: 1,
      image: '/test.jpg'
    };
    
    useCartStore.getState().addItem(item);
    const state = useCartStore.getState();
    expect(state.items.length).toBe(1);
    expect(state.getItemCount()).toBe(1);
  });

  test('should update quantity', () => {
    const item = {
      sku: 'TEST-001',
      name: 'Test Product',
      price: 100,
      qty: 1,
      image: '/test.jpg'
    };
    
    useCartStore.getState().addItem(item);
    useCartStore.getState().updateQty('TEST-001', 3);
    const state = useCartStore.getState();
    expect(state.items[0].qty).toBe(3);
    expect(state.getItemCount()).toBe(3);
  });

  test('should calculate total', () => {
    useCartStore.getState().addItem({
      sku: 'TEST-001',
      name: 'Test Product',
      price: 100,
      qty: 2,
      image: '/test.jpg'
    });
    
    expect(useCartStore.getState().getTotal()).toBe(200);
  });

  test('should remove item', () => {
    useCartStore.getState().addItem({
      sku: 'TEST-001',
      name: 'Test Product',
      price: 100,
      qty: 1,
      image: '/test.jpg'
    });
    
    useCartStore.getState().removeItem('TEST-001');
    expect(useCartStore.getState().items.length).toBe(0);
  });

  test('should clear cart', () => {
    useCartStore.getState().addItem({
      sku: 'TEST-001',
      name: 'Test Product',
      price: 100,
      qty: 1,
      image: '/test.jpg'
    });
    
    useCartStore.getState().clear();
    const state = useCartStore.getState();
    expect(state.items.length).toBe(0);
    expect(state.getItemCount()).toBe(0);
  });
});
