// src/store/wishlistStore.ts
import { create } from 'zustand';
import { Product } from '@/types';

type WishlistState = {
  items: Product[];
  toggleItem: (product: Product) => void;
  isItemInWishlist: (productId: number) => boolean;
};

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  toggleItem: (product) =>
    set((state) => {
      const itemExists = state.items.some(item => item.id === product.id);
      if (itemExists) {
        // إذا كان المنتج موجودًا، قم بإزالته
        return { items: state.items.filter((item) => item.id !== product.id) };
      } else {
        // إذا لم يكن موجودًا، قم بإضافته
        return { items: [...state.items, product] };
      }
    }),
  isItemInWishlist: (productId) => get().items.some(item => item.id === productId),
}));    