import { useState, useCallback } from 'react';
import { CartItem, Product } from '../types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.round((item.quantity + product.step) * 100) / 100 }
            : item
        );
      }
      return [...prev, { product, quantity: product.minQty }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (!existing) return prev;
      const newQty = Math.round((existing.quantity - existing.product.step) * 100) / 100;
      if (newQty <= 0) {
        return prev.filter(item => item.product.id !== productId);
      }
      return prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQty }
          : item
      );
    });
  }, []);

  const deleteFromCart = useCallback((productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const getQuantity = useCallback((productId: string) => {
    const item = items.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  }, [items]);

  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = items.length;

  const clearCart = useCallback(() => setItems([]), []);

  return {
    items,
    addToCart,
    removeFromCart,
    deleteFromCart,
    getQuantity,
    totalPrice,
    totalItems,
    clearCart,
  };
}
