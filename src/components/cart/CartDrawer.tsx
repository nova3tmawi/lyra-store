// src/components/cart/CartDrawer.tsx
"use client";

import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { isCartOpen, toggleCart, items, removeItem, updateQuantity } = useCartStore();
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 ${
          isCartOpen ? 'block' : 'hidden'
        }`}
        onClick={toggleCart}
      ></div>

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-lg z-50 transform transition-transform duration-300 flex flex-col text-gray-800`}
        style={{ 
          transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
          direction: 'rtl' 
        }}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">عربة التسوق</h2>
          <button onClick={toggleCart} className="text-2xl">&times;</button>
        </div>

        <div className="flex-grow p-4 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-8">عربة التسوق فارغة.</p>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex space-x-4 items-center">
                  {/* --- هذا هو السطر الذي تم إصلاحه --- */}
                  <Image src={item.imageUrls[0]} alt={item.name} width={80} height={80} className="rounded-md border"/>
                  
                  <div className="flex-grow">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.price} شيكل</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, 'decrease')} className="border rounded-md px-2 text-lg">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 'increase')} className="border rounded-md px-2 text-lg">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-red-500 text-sm font-semibold">إزالة</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>المجموع الفرعي</span>
              <span>{subtotal} شيكل</span>
            </div>
            <Link href="/checkout">
              <button onClick={toggleCart} className="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-[var(--primary)] transition-colors">
                إتمام الشراء
              </button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}