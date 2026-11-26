'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useSyncExternalStore,
  ReactNode,
} from 'react';
import { Product, CartItem } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, notes?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isHydrated: boolean;
  toastMessage: string | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'pecel_bu_dar_cart_v1';
const CART_CHANGE_EVENT = 'pecel_cart_state_change';

function getCartSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  return localStorage.getItem(LOCAL_STORAGE_KEY) || '[]';
}

function subscribeToCart(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(CART_CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CART_CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Subscribe to localStorage via useSyncExternalStore (safe for SSR & React 19)
  const cartRaw = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    () => '[]'
  );

  const items: CartItem[] = useMemo(() => {
    try {
      const parsed = JSON.parse(cartRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [cartRaw]);

  const isHydrated = true;

  const saveItems = (newItems: CartItem[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newItems));
      window.dispatchEvent(new Event(CART_CHANGE_EVENT));
    } catch (e) {
      console.error(e);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const dismissToast = () => {
    setToastMessage(null);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (product: Product, quantity = 1, notes = '') => {
    const existingIndex = items.findIndex((i) => i.product.id === product.id);
    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
        notes: notes || updated[existingIndex].notes,
      };
    } else {
      updated = [...items, { product, quantity, notes }];
    }
    saveItems(updated);
    showToast(`✓ "${product.name}" ditambahkan ke keranjang belanja!`);
  };

  const removeFromCart = (productId: string) => {
    const target = items.find((i) => i.product.id === productId);
    if (target) {
      showToast(`"${target.product.name}" dihapus dari keranjang.`);
    }
    const updated = items.filter((i) => i.product.id !== productId);
    saveItems(updated);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updated = items.map((i) =>
      i.product.id === productId ? { ...i, quantity } : i
    );
    saveItems(updated);
  };

  const clearCart = () => {
    saveItems([]);
    showToast('Keranjang belanja berhasil dikosongkan.');
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isHydrated,
        toastMessage,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
