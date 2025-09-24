// src/components/account/OrderHistoryItem.tsx
"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { useCartStore } from "@/store/cartStore"; // <-- استيراد مخزن السلة
import productsData from "@/../src/_data/products.json"; // <-- استيراد بيانات المنتجات
import { Product } from "@/types";

export type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};

export type Order = {
  id: string;
  date: string;
  status: 'قيد التجهيز' | 'تم الشحن' | 'تم التوصيل' | 'ملغي';
  total: number;
  items: OrderItem[];
};

type OrderHistoryItemProps = {
  order: Order;
};

const statusStyles = {
    'قيد التجهيز': 'bg-yellow-200 text-yellow-800',
    'تم الشحن': 'bg-blue-200 text-blue-800',
    'تم التوصيل': 'bg-green-200 text-green-800',
    'ملغي': 'bg-red-200 text-red-800',
};

export default function OrderHistoryItem({ order }: OrderHistoryItemProps) {
  const { addItem, toggleCart } = useCartStore(); // <-- استدعاء دوال السلة

  const handleReorder = () => {
    // --- إضافة منطق إعادة الطلب ---
    order.items.forEach(orderItem => {
        const productToAdd = (productsData as Product[]).find(p => p.id === orderItem.id);
        if (productToAdd) {
            // ملاحظة: سنضيف الكمية الموجودة في الطلب السابق
            for (let i = 0; i < orderItem.quantity; i++) {
                addItem(productToAdd);
            }
        }
    });
    toast.success("تمت إضافة منتجات الطلب إلى السلة!");
    toggleCart(); // فتح السلة مباشرة ليرى المستخدم المنتجات
    // --- نهاية المنطق ---
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-900 p-4 flex justify-between items-center">
        <div>
          <p className="font-bold text-white">رقم الطلب: #{order.id}</p>
          <p className="text-sm text-gray-400">تاريخ الطلب: {order.date}</p>
        </div>
        <div className={`text-sm font-bold py-1 px-3 rounded-full ${statusStyles[order.status]}`}>
          {order.status}
        </div>
      </div>
      <div className="p-4 space-y-4">
        {order.items.map(item => (
          <div key={item.id} className="flex items-center space-x-4">
            <Image src={item.imageUrl} alt={item.name} width={60} height={60} className="rounded-md" />
            <div className="flex-grow">
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-gray-400">{item.quantity} x {item.price} شيكل</p>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-700 p-4 flex justify-between items-center">
        <p className="text-lg font-bold text-white">الإجمالي: {order.total} شيكل</p>
        <button 
          onClick={handleReorder}
          className="bg-white text-gray-900 font-bold py-2 px-4 rounded-md hover:bg-[var(--accent)] hover:text-gray-900 transition-colors"
        >
          شراء مجددًا
        </button>
      </div>
    </div>
  );
}