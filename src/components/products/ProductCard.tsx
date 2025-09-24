"use client";

import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useQuickViewStore } from '@/store/quickViewStore';
import { useAuthStore } from '@/store/authStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';
import { useLoyaltyStore } from '@/store/loyaltyStore';
import { useAnimationStore } from '@/store/animationStore';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import toast from 'react-hot-toast';
import * as pixel from '@/lib/pixel';

const GoldenSealIcon = () => (
  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const EyeIcon = () => (
    <svg className="w-6 h-6 text-[var(--card-foreground)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const HeartIcon = ({ isFilled }: { isFilled: boolean }) => (
    <svg className={`w-6 h-6 transition-colors ${isFilled ? 'text-red-500' : 'text-[var(--card-foreground)]'}`} xmlns="http://www.w3.org/2000/svg" fill={isFilled ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
);

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCartStore();
  const { openModal } = useQuickViewStore();
  const { isLoggedIn } = useAuthStore();
  const { toggleItem, isItemInWishlist } = useWishlistStore();
  const { openLoginPrompt } = useUIStore();
  const { getCurrencyAsPoints } = useLoyaltyStore();
  const { triggerFly } = useAnimationStore();

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    const cardElement = e.currentTarget.closest('.group\\/card');
    const imageElement = cardElement?.querySelector('img');
    if (imageElement) {
        const rect = imageElement.getBoundingClientRect();
        triggerFly(product.imageUrls[0], rect);
    }

    addItem(product);
    toast.success(`${product.name} أضيف إلى السلة!`);
    
    pixel.event('AddToCart', {
        content_name: product.name,
        content_ids: [product.id.toString()],
        content_type: 'product',
        value: product.price,
        currency: 'ILS',
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    openModal(product);
  };
  
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      openLoginPrompt();
    } else {
      toggleItem(product);
      toast.success(!isItemInWishlist(product.id) ? "تمت الإضافة للمفضلة!" : "تمت الإزالة من المفضلة");
    }
  };

  return (
    <div className="group/card relative border border-transparent rounded-lg overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl bg-[var(--card-background)]">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-square w-full bg-gray-100 overflow-hidden relative">
          <Image
            src={product.imageUrls[0]}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
          />
          <button onClick={handleWishlistToggle} className="absolute top-3 right-3 z-10 p-1 bg-white/30 rounded-full backdrop-blur-sm hover:scale-110 transition-transform">
            <HeartIcon isFilled={isItemInWishlist(product.id)} />
          </button>
          
          {discountPercentage > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discountPercentage}%
            </div>
          )}
          
          {product.hasGoldenSeal && (
            <div className="group/seal absolute bottom-3 left-3 bg-white p-1 rounded-full shadow">
              <GoldenSealIcon />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-900 text-white text-xs text-center rounded-md p-2 opacity-0 group-hover/seal:opacity-100 transition-opacity pointer-events-none">
                مختبر ومضمون 100% من خبيرة LYRA
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-gray-900"></div>
              </div>
            </div>
          )}

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
              <button onClick={handleQuickView} className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:scale-110 transition-transform">
                  <EyeIcon />
              </button>
          </div>
        </div>
      </Link>
      
      <div className="p-4 text-[var(--card-foreground)]">
        <h3 className="text-md font-semibold mb-2 truncate" title={product.name}>
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
          <p className="text-lg font-bold text-[var(--primary)]">{product.price} شيكل</p>
          {product.originalPrice && (
            <p className="text-sm text-gray-500 line-through">
              {product.originalPrice} شيكل
            </p>
          )}
        </div>
        
        {isLoggedIn && (
            <p className="text-xs text-yellow-500 mt-1">
                أو {getCurrencyAsPoints(product.price)} نقطة
            </p>
        )}
        
        {product.stock && product.stock <= 10 && (
            <p className="text-xs text-red-500 font-bold mt-2">🔥 تبقى {product.stock} قطع فقط!</p>
        )}

      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white/80 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex justify-center items-end h-24">
        <button 
          onClick={handleAddToCart}
          className="bg-[var(--card-foreground)] text-white font-bold py-2 px-6 rounded-full shadow-lg transform translate-y-4 group-hover/card:translate-y-0 transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
        >
          أضف إلى السلة
        </button>
      </div>
    </div>
  );
};

export default ProductCard;