// src/store/animationStore.ts
import { create } from 'zustand';

type FlyToCartState = {
  isFlying: boolean;
  imageSrc: string | null;
  startPosition: { top: number; left: number; width: number; height: number } | null;
  triggerFly: (imgSrc: string, startPos: DOMRect) => void;
  resetFly: () => void;
};

export const useAnimationStore = create<FlyToCartState>((set) => ({
  isFlying: false,
  imageSrc: null,
  startPosition: null,
  triggerFly: (imageSrc, startPosition) => {
    set({ 
      isFlying: true, 
      imageSrc,
      startPosition: {
        top: startPosition.top,
        left: startPosition.left,
        width: startPosition.width,
        height: startPosition.height,
      }
    });
  },
  resetFly: () => set({ isFlying: false, imageSrc: null, startPosition: null }),
}));