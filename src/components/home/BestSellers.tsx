"use client";

import { useQuery } from "@tanstack/react-query";
import { getBestSellers } from "@/lib/api/products";
import ProductCard from "../products/ProductCard";
import AnimatedSection from "../ui/AnimatedSection";

export default function BestSellers() {
  const { data: bestSellers, isLoading } = useQuery({
    queryKey: ['bestSellers'],
    queryFn: getBestSellers,
  });

  if (isLoading) {
    return (
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10 text-[var(--foreground)]">الأكثر مبيعًا</h2>
        <p className="text-center">جاري تحميل المنتجات...</p>
      </section>
    );
  }

  return (
    <AnimatedSection>
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10 text-[var(--foreground)]">الأكثر مبيعًا</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {bestSellers?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </AnimatedSection>
  );
}