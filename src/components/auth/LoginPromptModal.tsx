// src/components/auth/LoginPromptModal.tsx
"use client";

import { useUIStore } from "@/store/uiStore";
import Modal from "../ui/Modal";
import Link from "next/link";

export default function LoginPromptModal() {
  const { isLoginPromptOpen, closeLoginPrompt } = useUIStore();

  return (
    <Modal isOpen={isLoginPromptOpen} onClose={closeLoginPrompt}>
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-sm w-full text-center text-gray-800">
        <h2 className="text-2xl font-bold mb-4">لحفظ مفضلتكِ</h2>
        <p className="text-gray-600 mb-6">
          يرجى تسجيل الدخول أولاً لتتمكني من إضافة المنتجات إلى قائمة المفضلة الخاصة بكِ.
        </p>
        <div className="flex flex-col gap-4">
          <Link href="/login">
            <button 
              onClick={closeLoginPrompt}
              className="w-full py-3 bg-gray-900 text-white font-bold rounded-md hover:bg-[var(--primary)] transition-colors"
            >
              تسجيل الدخول
            </button>
          </Link>
          <Link href="/register">
            <button 
              onClick={closeLoginPrompt}
              className="w-full py-3 bg-gray-200 text-gray-800 font-bold rounded-md hover:bg-gray-300 transition-colors"
            >
              إنشاء حساب جديد
            </button>
          </Link>
        </div>
      </div>
    </Modal>
  );
}