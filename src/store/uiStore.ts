// src/store/uiStore.ts
import { create } from 'zustand';

// --- إضافة نوع جديد لبيانات الإشعار ---
export type SocialProofData = {
  name: string;
  city: string;
  productName: string;
  productImage: string;
};
// --- نهاية الإضافة ---

type UIState = {
  isWheelOpen: boolean;
  openWheel: () => void;
  closeWheel: () => void;
  
  isFlashSaleActive: boolean;
  flashSaleEndTime: number | null;
  toggleFlashSale: () => void;
  
  isLoginPromptOpen: boolean;
  openLoginPrompt: () => void;
  closeLoginPrompt: () => void;
  
  isExitIntentOpen: boolean;
  openExitIntent: () => void;
  closeExitIntent: () => void;

  // --- إضافة حالة جديدة للإشعار ---
  socialProof: SocialProofData | null;
  showSocialProof: (data: SocialProofData) => void;
  hideSocialProof: () => void;
  // --- نهاية الإضافة ---
};

export const useUIStore = create<UIState>((set, get) => ({
  isWheelOpen: false,
  openWheel: () => set({ isWheelOpen: true }),
  closeWheel: () => set({ isWheelOpen: false }),

  isFlashSaleActive: false,
  flashSaleEndTime: null,
  
  toggleFlashSale: () => {
    const { isFlashSaleActive } = get();
    if (!isFlashSaleActive) {
      const endTime = new Date().getTime() + 60 * 60 * 1000;
      set({ isFlashSaleActive: true, flashSaleEndTime: endTime });
    } else {
      set({ isFlashSaleActive: false, flashSaleEndTime: null });
    }
  },

  isLoginPromptOpen: false,
  openLoginPrompt: () => set({ isLoginPromptOpen: true }),
  closeLoginPrompt: () => set({ isLoginPromptOpen: false }),
  
  isExitIntentOpen: false,
  openExitIntent: () => set({ isExitIntentOpen: true }),
  closeExitIntent: () => set({ isExitIntentOpen: false }),
  
  // --- إضافة دوال التحكم بالإشعار ---
  socialProof: null,
  showSocialProof: (data) => set({ socialProof: data }),
  hideSocialProof: () => set({ socialProof: null }),
  // --- نهاية الإضافة ---
}));