import { renderHook, act, waitFor } from '@testing-library/react';
import { CartProvider, useCart, CartItem } from '../cart-context';
import { ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

describe('Cart Context', () => {
  beforeEach(() => {
    global.localStorage.clear();
    jest.clearAllMocks();
  });

  describe('useCart hook', () => {
    it('should throw error when used outside CartProvider', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation();
      
      expect(() => {
        renderHook(() => useCart());
      }).toThrow('useCart must be used within CartProvider');
      
      consoleError.mockRestore();
    });

    it('should provide cart context when used within CartProvider', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      expect(result.current).toBeDefined();
      expect(result.current.items).toEqual([]);
      expect(result.current.total).toBe(0);
      expect(result.current.cart.totalItems).toBe(0);
    });
  });

  describe('addItem', () => {
    it('should add a new item to cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const newItem = {
        id: 1,
        title: 'Test Product',
        price: 99.99,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(newItem);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0]).toEqual({
        ...newItem,
        quantity: 1,
      });
      expect(result.current.total).toBe(99.99);
      expect(result.current.cart.totalItems).toBe(1);
    });

    it('should increment quantity when adding existing item', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.addItem(item);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].quantity).toBe(2);
      expect(result.current.total).toBe(100);
      expect(result.current.cart.totalItems).toBe(2);
    });

    it('should handle multiple different items', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item1 = { id: 1, title: 'Product 1', price: 10, thumbnail: 'test1.jpg' };
      const item2 = { id: 2, title: 'Product 2', price: 20, thumbnail: 'test2.jpg' };

      act(() => {
        result.current.addItem(item1);
        result.current.addItem(item2);
      });

      expect(result.current.items).toHaveLength(2);
      expect(result.current.total).toBe(30);
      expect(result.current.cart.totalItems).toBe(2);
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
      });

      expect(result.current.items).toHaveLength(1);

      act(() => {
        result.current.removeItem(1);
      });

      expect(result.current.items).toHaveLength(0);
      expect(result.current.total).toBe(0);
      expect(result.current.cart.totalItems).toBe(0);
    });

    it('should not affect cart when removing non-existent item', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.removeItem(999);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.total).toBe(50);
    });
  });

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 25,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.updateQuantity(1, 5);
      });

      expect(result.current.items[0].quantity).toBe(5);
      expect(result.current.total).toBe(125);
      expect(result.current.cart.totalItems).toBe(5);
    });

    it('should remove item when quantity is set to 0', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.updateQuantity(1, 0);
      });

      expect(result.current.items).toHaveLength(0);
    });

    it('should remove item when quantity is negative', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.updateQuantity(1, -5);
      });

      expect(result.current.items).toHaveLength(0);
    });

    it('should not affect non-existent items', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
        result.current.updateQuantity(999, 10);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].quantity).toBe(1);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item1 = { id: 1, title: 'Product 1', price: 10, thumbnail: 'test1.jpg' };
      const item2 = { id: 2, title: 'Product 2', price: 20, thumbnail: 'test2.jpg' };

      act(() => {
        result.current.addItem(item1);
        result.current.addItem(item2);
        result.current.clearCart();
      });

      expect(result.current.items).toHaveLength(0);
      expect(result.current.total).toBe(0);
      expect(result.current.cart.totalItems).toBe(0);
    });
  });

  describe('cart state', () => {
    it('should calculate correct total for multiple items', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item1 = { id: 1, title: 'Product 1', price: 15.50, thumbnail: 'test1.jpg' };
      const item2 = { id: 2, title: 'Product 2', price: 25.75, thumbnail: 'test2.jpg' };

      act(() => {
        result.current.addItem(item1);
        result.current.addItem(item2);
        result.current.updateQuantity(1, 3);
      });

      const expectedTotal = (15.50 * 3) + 25.75;
      expect(result.current.total).toBe(expectedTotal);
      expect(result.current.cart.totalItems).toBe(4);
    });

    it('should calculate correct totalItems', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item1 = { id: 1, title: 'Product 1', price: 10, thumbnail: 'test1.jpg' };
      const item2 = { id: 2, title: 'Product 2', price: 20, thumbnail: 'test2.jpg' };

      act(() => {
        result.current.addItem(item1);
        result.current.addItem(item1);
        result.current.addItem(item2);
      });

      expect(result.current.cart.totalItems).toBe(3);
    });
  });

  describe('cart open/close', () => {
    it('should start with cart closed', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      expect(result.current.isOpen).toBe(false);
    });

    it('should open cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      act(() => {
        result.current.openCart();
      });

      expect(result.current.isOpen).toBe(true);
    });

    it('should close cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      act(() => {
        result.current.openCart();
        result.current.closeCart();
      });

      expect(result.current.isOpen).toBe(false);
    });
  });

  describe('localStorage persistence', () => {
    it('should persist cart to localStorage when items are added', async () => {
      const { result } = renderHook(() => useCart(), { wrapper });
      
      const item = {
        id: 1,
        title: 'Test Product',
        price: 50,
        thumbnail: 'test.jpg',
      };

      act(() => {
        result.current.addItem(item);
      });

      await waitFor(() => {
        expect(localStorage.setItem).toHaveBeenCalledWith(
          'cart',
          JSON.stringify([{ ...item, quantity: 1 }])
        );
      });
    });

    it('should load cart from localStorage on mount', () => {
      const storedCart = [
        { id: 1, title: 'Stored Product', price: 75, thumbnail: 'stored.jpg', quantity: 2 },
      ];
      
      (localStorage.getItem as jest.Mock).mockReturnValueOnce(JSON.stringify(storedCart));

      const { result } = renderHook(() => useCart(), { wrapper });

      waitFor(() => {
        expect(result.current.items).toEqual(storedCart);
        expect(result.current.total).toBe(150);
      });
    });

    it('should handle invalid JSON in localStorage gracefully', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation();
      (localStorage.getItem as jest.Mock).mockReturnValueOnce('invalid json');

      const { result } = renderHook(() => useCart(), { wrapper });

      expect(result.current.items).toEqual([]);
      expect(consoleError).toHaveBeenCalledWith(
        'Failed to parse cart from localStorage',
        expect.any(Error)
      );
      
      consoleError.mockRestore();
    });
  });
});