"use client";

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import productsData from '@/../src/_data/products.json';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';
import StarRating from '@/components/ui/StarRating';
import useEmblaCarousel from 'embla-carousel-react';
import * as pixel from '@/lib/pixel';
import { useLoyaltyStore } from '@/store/loyaltyStore';
import { useQuery } from '@tanstack/react-query';
import { getProductById } from '@/lib/api/products';

const GoldenSealIcon = () => (
    <svg className="w-6 h-6 text-yellow-800" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const { isLoggedIn } = useAuthStore();
  const { addItem } = useCartStore();
  const { getCurrencyAsPoints } = useLoyaltyStore();
  
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId, // تأكد من أن الاستعلام لا يعمل إلا إذا كان هناك ID
  });

  const [activeImageUrl, setActiveImageUrl] = useState<string | undefined>();

  const [thumbRef] = useEmblaCarousel({
    containScroll: 'keepSnaps',
    dragFree: true,
  });

  useEffect(() => {
    if (product) {
      setActiveImageUrl(product.imageUrls[0]);
      pixel.event('ViewContent', {
        content_name: product.name,
        content_ids: [product.id.toString()],
        content_type: 'product',
        value: product.price,
        currency: 'ILS',
      });
    }
  }, [product]);

  if (isLoading) {
    return <div className="container mx-auto text-center py-20">جاري تحميل المنتج...</div>;
  }

  if (isError || !product) {
    notFound();
  }

  const parentPackage = product?.packageId ? (productsData as Product[]).find(p => p.id === product.packageId) : null;

  const handleAddToCart = () => {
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

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("شكرًا لكِ، تم استلام مراجعتك!");
  };

  const customerImages = product.reviews.flatMap(review => review.images || []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <div className="relative aspect-square w-full bg-gray-100 rounded-lg overflow-hidden">
            {activeImageUrl && (
                <Image 
                    src={activeImageUrl} 
                    alt={product.name} 
                    fill 
                    sizes="50vw" 
                    className="object-cover transition-opacity duration-300" 
                />
            )}
          </div>
          <div className="overflow-hidden mt-4" ref={thumbRef}>
            <div className="flex -ml-2">
              {product.imageUrls.map((url, index) => (
                <button 
                  key={index} 
                  onClick={() => setActiveImageUrl(url)} 
                  className={`relative flex-[0_0_20%] aspect-square rounded-md overflow-hidden border-2 ml-2 ${activeImageUrl === url ? 'border-[var(--primary)]' : 'border-transparent'}`}
                >
                  <Image src={url} alt={`Thumbnail ${index + 1}`} fill sizes="10vw" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4 text-[var(--foreground)]">{product.name}</h1>
          
          {product.hasGoldenSeal && (
            <div className="group/seal relative flex items-center space-x-2 rtl:space-x-reverse bg-yellow-100 text-yellow-900 font-semibold px-4 py-2 rounded-lg mb-6 cursor-help">
              <GoldenSealIcon />
              <span>حاصل على ختم LYRA الذهبي للجودة</span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-gray-900 text-white text-xs text-center rounded-md p-3 opacity-0 group-hover/seal:opacity-100 transition-opacity pointer-events-none">
                هذا الختم يعني أن خبيرة LYRA قد اختبرت هذا المنتج بنفسها وتضمن جودته وفعاليته 100%. نحن لا نبيع إلا ما نثق به.
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-900"></div>
              </div>
            </div>
          )}

          {(product.salesCount || product.viewersCount) && (
            <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-gray-400 mb-6">
              {product.salesCount && product.salesCount > 50 && (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="text-green-400">✔</span>
                  <span>تم بيعه <span className="font-bold text-white">{product.salesCount}+</span> مرة</span>
                </div>
              )}
              {product.viewersCount && product.viewersCount > 10 && (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="text-red-400">👀</span>
                  <span><span className="font-bold text-white">{product.viewersCount}</span> شخصًا يشاهدون هذا الآن</span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-baseline space-x-2 rtl:space-x-reverse mb-1">
            <p className="text-3xl font-bold text-[var(--primary)]">{product.price} شيكل</p>
            {product.originalPrice && (
              <p className="text-xl text-gray-400 line-through">
                {product.originalPrice} شيكل
              </p>
            )}
          </div>
          
          {isLoggedIn && (
            <p className="text-sm text-yellow-500 mb-6">
              أو احصلي عليه مقابل <span className="font-bold">{getCurrencyAsPoints(product.price)}</span> نقطة!
            </p>
          )}
          
          {product.stock && product.stock <= 10 && (
            <div className="my-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
              <div className="flex justify-between items-center text-red-300 font-bold text-sm mb-2">
                <span>🔥 على وشك النفاد!</span>
                <span>تبقى {product.stock} قطع فقط</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div 
                  className="bg-red-500 h-2.5 rounded-full" 
                  style={{ width: `${(product.stock / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {parentPackage && !product.isPackage && (
            <div className="border-2 border-dashed border-green-500 bg-green-50 p-6 rounded-lg my-8 text-center text-gray-800">
              <h3 className="text-xl font-bold text-green-800">وفرّي أكثر!</h3>
              <p className="text-green-700 mt-2 mb-4">
                احصلي على <span className="font-bold">{parentPackage.name}</span> الكاملة بـ <span className="font-bold">{parentPackage.price} شيكل</span> فقط بدلاً من {parentPackage.originalPrice} شيكل!
              </p>
              <Link href={`/products/${parentPackage.id}`}>
                <button className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 transition-colors">
                  اكتشفي المجموعة
                </button>
              </Link>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-2 text-[var(--foreground)]">الوصف</h2>
            <p className="text-[var(--muted)] leading-relaxed">{product.description}</p>
          </div>

          {product.expertChoice && (
            <div className="mb-8 bg-gray-800 border-l-4 border-[var(--primary)] p-6 rounded-lg">
              <h3 className="text-lg font-bold text-white mb-2">لماذا اختارته خبيرة LYRA؟</h3>
              <p className="text-gray-300 leading-relaxed italic">"{product.expertChoice}"</p>
            </div>
          )}

          <div className="flex items-center space-x-4">
            <button 
              onClick={handleAddToCart}
              className="flex-grow bg-gray-900 text-white py-3 rounded-md text-lg hover:bg-[var(--primary)] transition-colors duration-300"
            >
              أضف إلى السلة
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-gray-700">
        <h2 className="text-2xl font-bold mb-6">مراجعات عميلات LYRA</h2>

        {customerImages.length > 0 && (
            <div className="mb-12">
                <h3 className="text-xl font-semibold mb-4">من تجاربكم الواقعية ✨</h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {customerImages.map((img, index) => (
                        <div key={index} className="relative aspect-square rounded-lg overflow-hidden cursor-pointer">
                            <Image src={img} alt={`Customer review image ${index + 1}`} fill sizes="15vw" className="object-cover hover:scale-105 transition-transform" />
                        </div>
                    ))}
                </div>
            </div>
        )}
        
        <div className="space-y-8 mb-8">
          {product.reviews.length > 0 ? (
            product.reviews.map(review => (
              <div key={review.id} className="border-b border-gray-700 pb-6">
                <div className="flex items-center space-x-2">
                    <p className="font-bold">{review.author}</p>
                    <StarRating rating={review.rating} />
                </div>
                <p className="text-gray-300 my-3">{review.comment}</p>
                {review.images && review.images.length > 0 && (
                    <div className="flex space-x-2 rtl:space-x-reverse mt-3">
                        {review.images.map((img, index) => (
                             <div key={index} className="relative w-20 h-20 rounded-md overflow-hidden">
                                <Image src={img} alt={`Review image ${index + 1}`} fill sizes="10vw" className="object-cover" />
                            </div>
                        ))}
                    </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500">لا توجد مراجعات لهذا المنتج حتى الآن.</p>
          )}
        </div>
        <div>
          {isLoggedIn ? (
            <form onSubmit={handleAddReview} className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">أضيفي مراجعتك</h3>
              <textarea placeholder="اكتبي رأيك بالمنتج..." rows={4} className="w-full p-2 border rounded-md bg-gray-900 text-white border-gray-700"></textarea>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">إرفاق صور (اختياري)</label>
                <input type="file" multiple accept="image/*" className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--primary)] file:text-white hover:file:bg-pink-700"/>
              </div>
              <button type="submit" className="mt-4 bg-[var(--primary)] text-white px-6 py-2 rounded-md hover:opacity-90">
                إرسال المراجعة
              </button>
            </form>
          ) : (
            <div className="text-center bg-gray-800 p-6 rounded-lg">
              <p>
                <Link href="/login" className="font-bold text-[var(--primary)] hover:underline">سجلي الدخول</Link> لإضافة مراجعتك.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}