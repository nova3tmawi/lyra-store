"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getAllCustomerImages } from '@/lib/api/products';

export default function LooksPage() {
    const [hoveredProduct, setHoveredProduct] = useState<{ name: string; image: string; id: number } | null>(null);

    const { data: allCustomerImages, isLoading, isError } = useQuery({
        queryKey: ['customerImages'],
        queryFn: getAllCustomerImages,
    });

    if (isLoading) {
        return <div className="container mx-auto text-center py-20">جاري تحميل الصور...</div>;
    }

    if (isError || !allCustomerImages) {
        return <div className="container mx-auto text-center py-20">حدث خطأ أثناء تحميل الصور.</div>;
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    #LYRAInRealLife ✨
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-[var(--muted)]">
                    شاهدي كيف تستخدم عميلاتنا الرائعات منتجات LYRA. إطلالات حقيقية من مجتمعنا الملهم.
                </p>
            </div>

            {allCustomerImages.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {allCustomerImages.map((image, index) => (
                        <div 
                            key={index}
                            className="group relative aspect-square bg-gray-200 rounded-lg overflow-hidden shadow-sm"
                            onMouseEnter={() => setHoveredProduct({ name: image.productName, image: image.productImage, id: image.productId })}
                            onMouseLeave={() => setHoveredProduct(null)}
                        >
                            <Image 
                                src={image.src}
                                alt={`LYRA look by a customer for ${image.productName}`}
                                fill
                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <AnimatePresence>
                                    {hoveredProduct && hoveredProduct.id === image.productId && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute bottom-2 left-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-md shadow-lg"
                                        >
                                            <Link href={`/products/${hoveredProduct.id}`} className="flex items-center space-x-2 rtl:space-x-reverse text-gray-800">
                                                <div className="relative w-10 h-10 rounded-md overflow-hidden flex-shrink-0">
                                                    <Image src={hoveredProduct.image} alt={hoveredProduct.name} fill sizes="5vw" className="object-cover" />
                                                </div>
                                                <p className="text-xs font-bold leading-tight">{hoveredProduct.name}</p>
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-lg shadow-sm">
                    <p className="text-xl text-gray-500">لا توجد صور من العميلات لعرضها حاليًا.</p>
                    <p className="text-gray-400 mt-2">كوني أول من يشاركنا إطلالته!</p>
                </div>
            )}
        </div>
    );
}