// src/store/authStore.ts
import { create } from 'zustand';

type User = {
  name: string;
  email: string;
};

type AuthState = {
  isLoggedIn: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

// The correction is here: it should be useAuthStore
export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  login: (user) => set({ isLoggedIn: true, user }),
  logout: () => set({ isLoggedIn: false, user: null }),
}));