"use client";

import { useState, useMemo, useEffect } from "react";
import ProductCard from "@/components/products/ProductCard";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import FilterSidebar from "@/components/products/FilterSidebar";
import { usePersonalization } from "@/hooks/usePersonalization";
import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "@/lib/api/products";

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.categorySlug as string;
  const { trackCategoryView } = usePersonalization();

  // --- هذا هو التعديل ---
  // لقد أضفنا مصفوفة تبعية فارغة لضمان تشغيل هذا التأثير مرة واحدة فقط
  useEffect(() => {
    if (categorySlug) {
      trackCategoryView(categorySlug);
    }
  }, []); // <-- التعديل هنا

  const { data: categoryProducts, isLoading, isError } = useQuery({
    queryKey: ['products', categorySlug],
    queryFn: () => getProductsByCategory(categorySlug),
  });

  const [sortOrder, setSortOrder] = useState('default');
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  
  const filteredAndSortedProducts = useMemo(() => {
    if (!categoryProducts) return [];
    let products = [...categoryProducts];
    const activeFilterKeys = Object.keys(selectedFilters).filter(key => selectedFilters[key].length > 0);
    if (activeFilterKeys.length > 0) {
      products = products.filter(product => {
        return activeFilterKeys.every(filterName => {
          const selectedValues = selectedFilters[filterName];
          const productValues = product.attributes?.filter(attr => attr.name === filterName).map(attr => attr.value) || [];
          return selectedValues.some(selectedValue => productValues.includes(selectedValue));
        });
      });
    }
    switch (sortOrder) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }
    return products;
  }, [categoryProducts, sortOrder, selectedFilters]);

  const handleFilterChange = (filterName: string, value: string) => {
    setSelectedFilters(prevFilters => {
      const currentValues = prevFilters[filterName] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      
      return { ...prevFilters, [filterName]: newValues };
    });
  };

  if (isLoading) {
    return <div className="container mx-auto text-center py-20">جاري تحميل المنتجات...</div>;
  }

  if (isError) {
    return <div className="container mx-auto text-center py-20">حدث خطأ أثناء تحميل المنتجات.</div>;
  }
  
  const categoryName = categoryProducts?.[0]?.category || "المنتجات";
  const featuredProduct = categoryProducts?.find(p => p.isFeatured);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">{categoryName}</h1>
      <p className="text-lg text-[var(--muted)] text-center mb-12">
        تصفحي مجموعتنا المختارة بعناية للعناية بـ {categoryName.toLowerCase()}.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <div className="lg:col-span-1">
          <FilterSidebar 
            products={categoryProducts || []} 
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
          />
        </div>

        <main className="lg:col-span-3">
          <div className="flex justify-end mb-8">
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-gray-300 rounded-md p-2 bg-[var(--card-background)] text-[var(--foreground)]"
            >
              <option value="default">ترتيب افتراضي</option>
              <option value="rating-desc">الأعلى تقييمًا</option>
              <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
              <option value="price-desc">السعر: من الأعلى إلى الأعلى</option>
            </select>
          </div>

          {featuredProduct && (
            <div className="mb-12 bg-[var(--card-background)] rounded-lg shadow-lg overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4 items-center">
              <div className="p-8">
                <p className="font-bold text-[var(--primary)] mb-2">✨ الأكثر طلبًا هذا الأسبوع</p>
                <h2 className="text-3xl font-bold text-[var(--card-foreground)]">{featuredProduct.name}</h2>
                <p className="mt-4 text-[var(--muted)]">{featuredProduct.description}</p>
                <Link href={`/products/${featuredProduct.id}`}>
                  <button className="mt-6 bg-[var(--foreground)] text-[var(--background)] font-bold py-3 px-6 rounded-md hover:bg-[var(--primary)] hover:text-white transition-colors">
                    اكتشفيه الآن
                  </button>
                </Link>
              </div>
              <div className="h-64 lg:h-full">
                <Image 
                  src={featuredProduct.imageUrls[0]} 
                  alt={featuredProduct.name}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {filteredAndSortedProducts.map(product => (
              <ProductCard key={product.id} product={product} /> 
            ))}
          </div>

          {filteredAndSortedProducts.length === 0 && (
            <div className="text-center py-16 bg-gray-100 rounded-lg">
                <p className="text-xl text-gray-500">لا توجد منتجات تطابق الفلاتر المحددة.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}