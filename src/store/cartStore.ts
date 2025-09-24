// src/store/cartStore.ts
import { create } from 'zustand';
import { Product } from '@/types';

export type CartItem = Product & {
  quantity: number;
};

type CartState = {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product) => void;
  addBumpItem: (product: Product) => void; // دالة جديدة لإضافة منتج العرض
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, action: 'increase' | 'decrease') => void;
  toggleCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isCartOpen: false,
  addItem: (product) =>
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id);
      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { items: updatedItems };
      } else {
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }
    }),
  addBumpItem: (product) =>
    set((state) => {
      const itemExists = state.items.some(item => item.id === product.id);
      if (!itemExists) {
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }
      return state;
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    })),
  updateQuantity: (productId, action) =>
    set((state) => ({
      items: state.items.map((item) => {
        if (item.id === productId) {
          const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
    })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeCart: () => set({ isCartOpen: false }),
  clearCart: () => set({ items: [] }),
}));