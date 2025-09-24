// src/store/couponStore.ts
import { create } from 'zustand';

// --- إضافة نوع بيانات جديد وتفاصيل للكوبونات ---
export type Coupon = {
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  expiryDate?: string; // تاريخ انتهاء الصلاحية
};

// بيانات وهمية للكوبونات المتاحة
const availableCoupons: Coupon[] = [
  { code: "WELCOME10", description: "خصم 10% للترحيب بكِ في عالم LYRA", type: 'percentage', value: 10, expiryDate: "2025-12-31" },
  { code: "LYRA50", description: "خصم 50% بمناسبة الجمعة البيضاء", type: 'percentage', value: 50, expiryDate: "2025-11-29" },
  { code: "WINNER25", description: "جائزتك من عجلة الحظ! خصم 25 شيكل", type: 'fixed', value: 25, expiryDate: "2025-10-15" },
  { code: "SPIN15", description: "جائزتك من عجلة الحظ! خصم 15%", type: 'percentage', value: 15, expiryDate: "2025-10-15" },
];

// لنفترض أن المستخدم يمتلك بعض هذه الكوبونات
const MOCK_USER_COUPONS = ["WELCOME10", "WINNER25"];
// --- نهاية الإضافة ---


type CouponState = {
  userCoupons: Coupon[]; // <-- محفظة كوبونات المستخدم
  appliedCoupon: string | null;
  discount: number;
  applyCoupon: (code: string, subtotal: number) => boolean;
  removeCoupon: () => void;
};

export const useCouponStore = create<CouponState>((set) => ({
  // فلترة الكوبونات المتاحة لعرض كوبونات المستخدم فقط
  userCoupons: availableCoupons.filter(c => MOCK_USER_COUPONS.includes(c.code)),
  appliedCoupon: null,
  discount: 0,
  
  applyCoupon: (code, subtotal) => {
    const coupon = availableCoupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      let discountValue = 0;
      if (coupon.type === 'percentage') {
        discountValue = (subtotal * coupon.value) / 100;
      } else {
        discountValue = coupon.value;
      }
      set({ appliedCoupon: coupon.code, discount: discountValue });
      return true;
    }
    set({ appliedCoupon: null, discount: 0 });
    return false;
  },
  
  removeCoupon: () => set({ appliedCoupon: null, discount: 0 }),
}));