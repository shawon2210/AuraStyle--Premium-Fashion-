import { GET as getProducts } from '../app/api/products/route';
import { GET as getProduct } from '../app/api/products/[id]/route';
import { GET as getCart, POST as postCart } from '../app/api/cart/route';
import { GET as getHealth } from '../app/api/health/route';

describe('API Routes', () => {
  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const response = await getProducts();
      const data = await response.json();
      
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.count).toBeGreaterThan(0);
    });
  });

  describe('GET /api/products/[id]', () => {
    it('should return a single product', async () => {
      const req = new Request('http://localhost:3000/api/products/1');
      const response = await getProduct(req, { params: { id: '1' } });
      const data = await response.json();
      
      expect(data.success).toBe(true);
      expect(data.data).toHaveProperty('id');
      expect(data.data.id).toBe('1');
    });

    it('should return 404 for non-existent product', async () => {
      const req = new Request('http://localhost:3000/api/products/999');
      const response = await getProduct(req, { params: { id: '999' } });
      const data = await response.json();
      
      expect(response.status).toBe(404);
      expect(data.success).toBe(false);
    });
  });

  describe('GET /api/cart', () => {
    it('should return empty cart', async () => {
      const response = await getCart();
      const data = await response.json();
      
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
    });
  });

  describe('POST /api/cart', () => {
    it('should add item to cart', async () => {
      const item = { id: '1', name: 'Test Product', quantity: 1 };
      const req = new Request('http://localhost:3000/api/cart', {
        method: 'POST',
        body: JSON.stringify(item)
      });
      const response = await postCart(req);
      const data = await response.json();
      
      expect(data.success).toBe(true);
      expect(data.data).toEqual(item);
    });
  });

  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await getHealth();
      const data = await response.json();
      
      expect(data.success).toBe(true);
      expect(data.status).toBe('healthy');
      expect(data).toHaveProperty('timestamp');
      expect(data).toHaveProperty('uptime');
    });
  });
});
