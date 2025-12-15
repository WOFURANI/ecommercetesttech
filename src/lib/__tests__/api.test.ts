import {
  generateProductSlug,
  getProductIdFromSlug,
  getProducts,
  getProduct,
  searchProducts,
  getCategories,
  loginUser,
  getCurrentUser,
} from '../api';
import { Product } from '../types';

describe('API Utility Functions', () => {
  describe('generateProductSlug', () => {
    it('should generate a slug from product title and id', () => {
      const product = {
        id: 1,
        title: 'Essence Mascara Lash Princess',
      } as Product;

      const slug = generateProductSlug(product);
      expect(slug).toBe('1-essence-mascara-lash-princess');
    });

    it('should handle special characters', () => {
      const product = {
        id: 2,
        title: 'Product @#$% Name!!!',
      } as Product;

      const slug = generateProductSlug(product);
      expect(slug).toBe('2-product-name');
    });

    it('should handle multiple spaces', () => {
      const product = {
        id: 3,
        title: 'Product   With    Spaces',
      } as Product;

      const slug = generateProductSlug(product);
      expect(slug).toBe('3-product-with-spaces');
    });

    it('should convert to lowercase', () => {
      const product = {
        id: 4,
        title: 'UPPERCASE PRODUCT',
      } as Product;

      const slug = generateProductSlug(product);
      expect(slug).toBe('4-uppercase-product');
    });
  });

  describe('getProductIdFromSlug', () => {
    it('should extract product ID from slug', () => {
      const id = getProductIdFromSlug('1-essence-mascara-lash-princess');
      expect(id).toBe(1);
    });

    it('should handle multi-digit IDs', () => {
      const id = getProductIdFromSlug('123-product-name');
      expect(id).toBe(123);
    });

    it('should return NaN for invalid slug', () => {
      const id = getProductIdFromSlug('invalid-slug');
      expect(id).toBeNaN();
    });
  });

  describe('getProducts', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should fetch products with default parameters', async () => {
      const mockResponse = {
        products: [{ id: 1, title: 'Product 1' }],
        total: 1,
        skip: 0,
        limit: 12,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await getProducts();

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products?limit=12&skip=0',
        { next: { revalidate: 60 } }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should fetch products with custom limit and skip', async () => {
      const mockResponse = {
        products: [],
        total: 0,
        skip: 10,
        limit: 5,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await getProducts(5, 10);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products?limit=5&skip=10',
        { next: { revalidate: 60 } }
      );
    });

    it('should fetch products by category', async () => {
      const mockResponse = {
        products: [],
        total: 0,
        skip: 0,
        limit: 12,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await getProducts(12, 0, 'beauty');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products/category/beauty?limit=12&skip=0',
        { next: { revalidate: 60 } }
      );
    });

    it('should throw error on failed fetch', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(getProducts()).rejects.toThrow('Failed to fetch products');
    });
  });

  describe('getProduct', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should fetch a single product by ID', async () => {
      const mockProduct = {
        id: 1,
        title: 'Product 1',
        price: 99.99,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProduct,
      });

      const result = await getProduct(1);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products/1',
        { next: { revalidate: 60 } }
      );
      expect(result).toEqual(mockProduct);
    });

    it('should throw error when product not found', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(getProduct(999)).rejects.toThrow('Failed to fetch product');
    });
  });

  describe('searchProducts', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should search products with query', async () => {
      const mockResponse = {
        products: [{ id: 1, title: 'Phone' }],
        total: 1,
        skip: 0,
        limit: 12,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await searchProducts('phone');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products/search?q=phone&limit=12&skip=0',
        { next: { revalidate: 60 } }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should encode special characters in query', async () => {
      const mockResponse = {
        products: [],
        total: 0,
        skip: 0,
        limit: 12,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await searchProducts('phone & tablet');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products/search?q=phone%20%26%20tablet&limit=12&skip=0',
        { next: { revalidate: 60 } }
      );
    });

    it('should throw error on failed search', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(searchProducts('test')).rejects.toThrow('Failed to search products');
    });
  });

  describe('getCategories', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should fetch categories', async () => {
      const mockCategories = ['beauty', 'fragrances', 'furniture'];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategories,
      });

      const result = await getCategories();

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/products/categories',
        { next: { revalidate: 3600 } }
      );
      expect(result).toEqual(mockCategories);
    });

    it('should throw error on failed fetch', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(getCategories()).rejects.toThrow('Failed to fetch categories');
    });
  });

  describe('loginUser', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should login user with credentials', async () => {
      const mockAuthResponse = {
        id: 1,
        username: 'testuser',
        email: 'test@example.com',
        token: 'mock-token',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockAuthResponse,
      });

      const result = await loginUser('testuser', 'password123');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'testuser',
            password: 'password123',
            expiresInMins: 30,
          }),
        }
      );
      expect(result).toEqual(mockAuthResponse);
    });

    it('should throw error on invalid credentials', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(loginUser('wrong', 'credentials')).rejects.toThrow('Invalid credentials');
    });
  });

  describe('getCurrentUser', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    it('should fetch current user with token', async () => {
      const mockUserResponse = {
        id: 1,
        username: 'testuser',
        email: 'test@example.com',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUserResponse,
      });

      const result = await getCurrentUser('mock-token');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dummyjson.com/auth/me',
        {
          headers: { Authorization: 'Bearer mock-token' },
        }
      );
      expect(result).toEqual(mockUserResponse);
    });

    it('should throw error on invalid token', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(getCurrentUser('invalid-token')).rejects.toThrow('Failed to get user');
    });
  });
});
