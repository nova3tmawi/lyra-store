// src/store/quickViewStore.ts
import { create } from 'zustand';
import { Product } from '@/types';

type QuickViewState = {
  isOpen: boolean;
  product: Product | null;
  openModal: (product: Product) => void;
  closeModal: () => void;
};

export const useQuickViewStore = create<QuickViewState>((set) => ({
  isOpen: false,
  product: null,
  openModal: (product) => set({ isOpen: true, product: product }),
  closeModal: () => set({ isOpen: false, product: null }),
}));