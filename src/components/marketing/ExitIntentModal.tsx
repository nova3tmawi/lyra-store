// src/components/marketing/ExitIntentModal.tsx
"use client";

import { useUIStore } from "@/store/uiStore";
import Modal from "../ui/Modal";
import toast from "react-hot-toast";

export default function ExitIntentModal() {
  const { isExitIntentOpen, closeExitIntent } = useUIStore();
  
  const handleCopyCoupon = () => {
    const coupon = "COMEBACK15";
    navigator.clipboard.writeText(coupon);
    toast.success(`تم نسخ الكوبون: ${coupon}`);
    closeExitIntent();
  };

  return (
    <Modal isOpen={isExitIntentOpen} onClose={closeExitIntent}>
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center text-gray-800">
        <h2 className="text-3xl font-bold mb-2">لحظة من فضلك!</h2>
        <p className="text-lg text-[var(--primary)] font-bold mb-4">لا تذهبي بعد!</p>
        <p className="text-gray-600 mb-6">
          كهدية خاصة لكِ، استخدمي كود الخصم التالي للحصول على <span className="font-bold">خصم 15%</span> على طلبكِ الآن!
        </p>
        
        <div className="bg-gray-100 border-2 border-dashed border-gray-300 text-gray-800 text-2xl font-bold p-4 rounded-lg mb-6">
          COMEBACK15
        </div>

        <button
          onClick={handleCopyCoupon}
          className="w-full py-3 bg-gray-900 text-white font-bold rounded-md hover:bg-[var(--primary)] transition-colors"
        >
          انسخي الكود وأكملي التسوق
        </button>
      </div>
    </Modal>
  );
}