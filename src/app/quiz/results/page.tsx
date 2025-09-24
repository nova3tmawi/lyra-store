// src/app/quiz/results/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import productsData from "@/../src/_data/products.json";
import { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

export default function QuizResultsPage() {
  const searchParams = useSearchParams();
  const answers = searchParams.getAll('a'); // قراءة مصفوفة الإجابات 'a' من الرابط

  // هذا منطق بسيط للتوصية، يمكن تطويره لاحقًا
  // سنقوم بترشيح المنتجات التي تطابق اهتمام العميلة (الإجابة الثانية)
  const recommendedProducts: Product[] = productsData.filter(product => {
    if (answers[1] === "التفتيح والنضارة") {
      return product.categorySlug === 'bikini-care' || product.categorySlug === 'daily-routine';
    }
    if (answers[1] === "الترطيب العميق") {
        return product.categorySlug === 'daily-routine';
    }
    // يمكن إضافة المزيد من القواعد هنا
    return true; // إذا لم يوجد تطابق، اعرض كل المنتجات
  });
  
  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">روتينكِ المخصص جاهز!</h1>
      <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-12">
        بناءً على إجاباتكِ، قمنا باختيار هذه المجموعة من المنتجات التي نعتقد أنها ستكون مثالية لكِ.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Link href="/shop" className="inline-block mt-12 text-gray-600 font-semibold hover:text-pink-600">
        أو تصفحي جميع فئات المتجر &rarr;
      </Link>
    </div>
  );
}