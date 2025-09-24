// src/components/marketing/FlashSaleBanner.tsx
"use client";

import { useUIStore } from "@/store/uiStore";
import { useCountdown } from "@/hooks/useCountdown"; // <-- استيراد العداد
import { useEffect } from "react";

// مكون صغير لعرض أرقام العداد بشكل جميل
const CountdownBlock = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center">
        <span className="text-xl md:text-2xl font-bold">{value.toString().padStart(2, '0')}</span>
        <span className="text-xs">{label}</span>
    </div>
);

export default function FlashSaleBanner() {
  const { isFlashSaleActive, flashSaleEndTime, toggleFlashSale } = useUIStore();
  
  // إذا لم يكن هناك وقت انتهاء، لا تعرض العداد
  const countdown = useCountdown(flashSaleEndTime || 0);

  // التأكد من إيقاف الحملة عند انتهاء الوقت
  useEffect(() => {
    if (countdown.isFinished && isFlashSaleActive) {
      toggleFlashSale();
    }
  }, [countdown.isFinished, isFlashSaleActive, toggleFlashSale]);

  if (!isFlashSaleActive || !flashSaleEndTime) {
    return null;
  }

  return (
    <div className="bg-yellow-400 text-gray-900 font-bold text-center p-3 relative flex items-center justify-center gap-4 md:gap-8">
      <span className="hidden md:inline">🎉</span>
      <span className="text-sm md:text-base">الخميس الذهبي! خصم 25% ينتهي خلال:</span>
      
      {/* عرض العداد */}
      <div className="flex items-center space-x-2 md:space-x-4 rtl:space-x-reverse">
        <CountdownBlock value={countdown.hours} label="ساعة" />
        <span className="font-bold text-xl">:</span>
        <CountdownBlock value={countdown.minutes} label="دقيقة" />
        <span className="font-bold text-xl">:</span>
        <CountdownBlock value={countdown.seconds} label="ثانية" />
      </div>
      
      <button 
        onClick={toggleFlashSale} 
        className="absolute top-1/2 right-4 -translate-y-1/2 text-xl hidden md:block"
        aria-label="إغلاق"
      >
        &times;
      </button>
    </div>
  );
}