// src/components/products/QuickView.tsx
"use client";

import { useQuickViewStore } from "@/store/quickViewStore";
import { useCartStore } from "@/store/cartStore";
import Modal from "../ui/Modal";
import Image from "next/image";
import toast from "react-hot-toast";
import Link from "next/link";

export default function QuickView() {
  const { isOpen, product, closeModal } = useQuickViewStore();
  const { addItem } = useCartStore();

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} أضيف إلى السلة!`);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal}>
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-4xl w-full text-gray-800 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-lg overflow-hidden">
            <Image 
                src={product.imageUrls[0]} 
                alt={product.name} 
                width={400} 
                height={400} 
                className="w-full h-full object-cover"
            />
        </div>
        
        <div className="flex flex-col">
            <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
            <div className="flex items-baseline space-x-2 mb-4">
                <p className="text-2xl font-bold text-[var(--primary)]">{product.price} شيكل</p>
                {product.originalPrice && (
                    <p className="text-lg text-gray-400 line-through">{product.originalPrice} شيكل</p>
                )}
            </div>
            <p className="text-gray-600 mb-6 flex-grow">{product.description.substring(0, 150)}...</p>
            
            <button 
                onClick={handleAddToCart}
                className="w-full py-3 bg-gray-900 text-white font-bold rounded-md hover:bg-[var(--primary)] transition-colors"
            >
                أضف إلى السلة
            </button>
            <Link href={`/products/${product.id}`} onClick={closeModal} className="text-center text-sm text-gray-500 mt-4 hover:underline">
                عرض التفاصيل الكاملة للمنتج
            </Link>
        </div>
      </div>
    </Modal>
  );
}