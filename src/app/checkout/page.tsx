"use client";

import { useCartStore } from "@/store/cartStore";
import { useCouponStore } from "@/store/couponStore";
import { useAuthStore } from "@/store/authStore";
import { useLoyaltyStore } from "@/store/loyaltyStore";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import toast from 'react-hot-toast';
import productsData from "@/../src/_data/products.json";
import { Product } from "@/types";
import * as pixel from '@/lib/pixel';

export default function CheckoutPage() {
  const { items, clearCart, addBumpItem } = useCartStore();
  const { appliedCoupon, discount: couponDiscount, applyCoupon, removeCoupon } = useCouponStore();
  const { isLoggedIn } = useAuthStore();
  const { availablePoints, pointsToRedeem, pointsDiscount, setPointsToRedeem, applyPoints, removePoints, getPointsAsCurrency } = useLoyaltyStore();
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');

  const orderBumpProduct = (productsData as Product[]).find(p => p.isOrderBump);
  const isBumpAdded = items.some(item => item.id === orderBumpProduct?.id);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingCost = 20;
  const total = subtotal - couponDiscount - pointsDiscount + shippingCost;

  useEffect(() => {
    if (items.length > 0) {
      pixel.event('InitiateCheckout', {
        content_ids: items.map(item => item.id.toString()),
        content_type: 'product',
        num_items: items.reduce((acc, item) => acc + item.quantity, 0),
        value: total,
        currency: 'ILS',
      });
    }
  }, []);

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const success = applyCoupon(couponCode, subtotal);
    if (success) {
      toast.success("تم تطبيق الكوبون بنجاح!");
    } else {
      toast.error("كود الخصم غير صالح أو منتهي الصلاحية.");
    }
  };

  const handleAddBump = () => {
    if (orderBumpProduct) {
        addBumpItem(orderBumpProduct);
        toast.success(`${orderBumpProduct.name} أضيف إلى طلبك!`);
    }
  };

  const handleApplyPoints = () => {
    applyPoints();
    const discountValue = getPointsAsCurrency(pointsToRedeem);
    if (discountValue > 0) {
        toast.success(`🎉 تهانينا! لقد وفرتِ ${discountValue.toFixed(2)} شيكل باستخدام نقاطك!`);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !city || !address) {
      toast.error("يرجى ملء جميع الحقول المطلوبة.");
      return;
    }
    const orderData = {
      customer: { name, phone, city, address },
      items: items,
      total: total,
      coupon: appliedCoupon,
      pointsRedeemed: pointsToRedeem,
    };

    pixel.event('Purchase', {
        content_ids: items.map(item => item.id.toString()),
        content_type: 'product',
        num_items: items.reduce((acc, item) => acc + item.quantity, 0),
        value: total,
        currency: 'ILS',
    });

    console.log("Order Submitted:", orderData);
    
    toast.success("تم إرسال طلبك بنجاح!");
    clearCart();
    removeCoupon();
    removePoints();
    router.push('/thank-you');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-3xl font-bold mb-4">عربة التسوق فارغة</h1>
        <p className="text-[var(--muted)] mb-8">
          يبدو أنك لم تقم بإضافة أي منتجات إلى سلتك بعد.
        </p>
        <Link href="/" className="bg-[var(--primary)] text-white px-8 py-3 rounded-md hover:opacity-90">
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[var(--background)]">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 py-12 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md text-gray-800">
            <h2 className="text-2xl font-bold mb-6">معلومات الشحن</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">الاسم الكامل</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium">رقم الهاتف</label>
                <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium">المدينة</label>
                <input type="text" id="city" value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium">العنوان التفصيلي</label>
                <textarea id="address" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
            </form>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md text-gray-800">
          <h2 className="text-2xl font-bold mb-6">ملخص الطلب</h2>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                  <Image src={item.imageUrls[0]} alt={item.name} width={64} height={64} className="rounded-md border"/>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">الكمية: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">{item.price * item.quantity} شيكل</p>
              </div>
            ))}
          </div>
          <div className="border-t my-6"></div>
          
          {orderBumpProduct && !isBumpAdded && (
            <div className="bg-pink-50 border-2 border-dashed border-pink-300 p-4 rounded-lg mb-6 text-center">
                <h3 className="font-bold text-pink-800">عرض خاص لمرة واحدة!</h3>
                <p className="text-sm text-pink-700 mt-1">
                أضيفي '{orderBumpProduct.name}' لطلبكِ بـ {orderBumpProduct.price} شيكل فقط بدلاً من {orderBumpProduct.originalPrice}!
                </p>
                <button 
                    onClick={handleAddBump}
                    className="mt-3 bg-pink-200 text-pink-800 font-bold px-4 py-2 rounded-md text-sm hover:bg-pink-300"
                >
                نعم، أضيفي هذا العرض!
                </button>
            </div>
          )}

           {isLoggedIn && availablePoints > 0 && (
            <div className="space-y-2 mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h3 className="font-bold text-yellow-800">برنامج الولاء</h3>
              <p className="text-sm text-yellow-700">
                لديكِ <span className="font-bold">{availablePoints}</span> نقطة متاحة (تساوي {getPointsAsCurrency(availablePoints).toFixed(2)} شيكل).
              </p>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <input 
                  type="range" 
                  min="0" 
                  max={availablePoints} 
                  value={pointsToRedeem}
                  onChange={(e) => setPointsToRedeem(Number(e.target.value))}
                  className="w-full h-2 bg-yellow-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <p className="text-center font-bold text-yellow-800">{pointsToRedeem} نقطة</p>
              <button 
                onClick={handleApplyPoints}
                disabled={pointsToRedeem === 0}
                className="w-full bg-yellow-400 text-yellow-900 font-bold py-2 rounded-md hover:bg-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                تطبيق خصم النقاط ({getPointsAsCurrency(pointsToRedeem).toFixed(2)} شيكل)
              </button>
            </div>
          )}

          <div className="space-y-2 mb-6">
            <label htmlFor="coupon" className="font-semibold">هل لديكِ كوبون خصم؟</label>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <input type="text" id="coupon" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="أدخلي الكود هنا" className="flex-grow border border-gray-300 rounded-md p-2" disabled={!!appliedCoupon}/>
              <button onClick={handleApplyCoupon} disabled={!!appliedCoupon} className="bg-gray-200 text-gray-800 font-bold px-4 rounded-md hover:bg-gray-300 disabled:opacity-50">
                تطبيق
              </button>
            </div>
            {appliedCoupon && (
              <div className="text-sm text-green-600 flex justify-between items-center mt-2">
                <span>تم تطبيق الكوبون: {appliedCoupon}</span>
                <button onClick={() => { removeCoupon(); toast.success('تمت إزالة الكوبون'); }} className="text-red-500 font-bold text-lg">&times;</button>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>المجموع الفرعي</span>
              <span>{subtotal.toFixed(2)} شيكل</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>خصم الكوبون</span>
                <span>-{couponDiscount.toFixed(2)} شيكل</span>
              </div>
            )}
            {pointsDiscount > 0 && (
              <div className="flex justify-between text-yellow-600">
                <span>خصم النقاط</span>
                <span className="flex items-center">
                  -{pointsDiscount.toFixed(2)} شيكل
                  <button onClick={() => { removePoints(); toast.success('تمت إزالة خصم النقاط'); }} className="text-red-500 font-bold text-lg mr-2 rtl:ml-2 rtl:mr-0">&times;</button>
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span>رسوم الشحن</span>
              <span>{shippingCost.toFixed(2)} شيكل</span>
            </div>
            <div className="flex justify-between font-bold text-xl mt-2 border-t pt-2">
              <span>المجموع الكلي</span>
              <span>{total.toFixed(2)} شيكل</span>
            </div>
          </div>

          <button onClick={handleSubmit} type="submit" className="w-full bg-gray-900 text-white py-3 mt-8 rounded-md text-lg hover:bg-[var(--primary)] transition-colors">
            تأكيد الطلب (الدفع عند الاستلام)
          </button>
        </div>
      </div>
    </div>
  );
} 