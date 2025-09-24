// src/lib/pixel.ts

// تعريف نوع النافذة ليشمل دالة البيكسل لتجنب أخطاء TypeScript
declare global {
  interface Window {
    fbq: (...args: any[]) => void;
  }
}

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

// دالة لتتبع مشاهدة الصفحة (تلقائياً)
export const pageview = () => {
  if (window.fbq && FB_PIXEL_ID) {
    window.fbq('track', 'PageView');
  }
};

// دالة لتتبع الأحداث المخصصة
// eventName: اسم الحدث القياسي (e.g., 'AddToCart', 'Purchase')
// options: بيانات إضافية عن الحدث
export const event = (eventName: string, options: Record<string, any> = {}) => {
  if (window.fbq && FB_PIXEL_ID) {
    window.fbq('track', eventName, options);
  }
};