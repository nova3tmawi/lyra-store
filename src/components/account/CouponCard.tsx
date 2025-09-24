// src/components/account/CouponCard.tsx
"use client";

import { type Coupon } from "@/store/couponStore";
import { useCouponStore } from "@/store/couponStore";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type CouponCardProps = {
  coupon: Coupon;
};

export default function CouponCard({ coupon }: CouponCardProps) {
  const router = useRouter();
  
  const handleCopyAndShop = () => {
    navigator.clipboard.writeText(coupon.code);
    toast.success(`تم نسخ الكوبون: ${coupon.code}`);
    router.push('/shop'); // توجيه المستخدم للتسوق مباشرة
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col justify-between border-l-4 border-[var(--primary)]">
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-2xl font-bold text-white tracking-widest bg-gray-900 px-3 py-1 rounded-md border-2 border-dashed border-gray-600">
            {coupon.code}
          </h3>
          <p className="text-xl font-bold text-[var(--primary)]">
            {coupon.type === 'percentage' ? `${coupon.value}%` : `${coupon.value}₪`}
          </p>
        </div>
        <p className="text-gray-300 mt-4">{coupon.description}</p>
      </div>
      <div className="mt-6">
        {coupon.expiryDate && (
          <p className="text-xs text-gray-500 mb-4">
            تنتهي الصلاحية في: {new Date(coupon.expiryDate).toLocaleDateString('ar-EG')}
          </p>
        )}
        <button 
          onClick={handleCopyAndShop}
          className="w-full bg-white text-gray-900 font-bold py-2 rounded-md hover:bg-[var(--accent)] hover:text-gray-900 transition-colors"
        >
          انسخي الكود وتسوقي الآن
        </button>
      </div>
    </div>
  );
}