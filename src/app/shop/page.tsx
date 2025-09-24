"use client"; // <-- تغيير مهم: يجب تحويلها إلى Client Component لاستخدام useQuery

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '@/lib/api/products';

export default function ShopPage() {
  const { data: categories, isLoading, isError } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  if (isLoading) {
    return <div className="container mx-auto text-center py-20">جاري تحميل الفئات...</div>;
  }

  if (isError || !categories) {
    return <div className="container mx-auto text-center py-20">حدث خطأ أثناء تحميل الفئات.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">تسوقي حسب الفئة</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map(category => (
          <Link key={category.slug} href={`/shop/${category.slug}`}>
            <div className="relative aspect-[4/3] bg-white rounded-lg overflow-hidden group shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center p-4">
                <h2 className="text-3xl font-bold text-white text-center">{category.name}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}