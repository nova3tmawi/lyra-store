// src/app/account/coupons/page.tsx
"use client";

import { useCouponStore } from "@/store/couponStore";
import Link from "next/link";
import CouponCard from "@/components/account/CouponCard";

export default function CouponsPage() {
  const { userCoupons } = useCouponStore();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/account" className="text-sm text-gray-400 hover:text-white">&larr; العودة للحساب</Link>
        <h1 className="text-3xl font-bold mt-2">محفظة الكوبونات</h1>
      </div>

      {userCoupons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userCoupons.map(coupon => (
            <CouponCard key={coupon.code} coupon={coupon} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-800 rounded-lg">
          <p className="text-xl text-gray-400">لا توجد لديكِ كوبونات حاليًا.</p>
          <p className="text-gray-500 mt-2">أكملي المهمات ودوّري عجلة الحظ لتحصلي على كوبونات جديدة!</p>
        </div>
      )}
    </div>
  );
}