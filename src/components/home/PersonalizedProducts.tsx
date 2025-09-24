"use client";

import { usePersonalization } from "@/hooks/usePersonalization";
import ProductCard from "../products/ProductCard";
import AnimatedSection from "../ui/AnimatedSection";

export default function PersonalizedProducts() {
    const { recommendedProducts, isLoading } = usePersonalization();

    if (isLoading) {
        return (
            <section className="mb-20">
              <h2 className="text-3xl font-bold text-center mb-10 text-[var(--foreground)]">اخترنا لكِ 💖</h2>
              <p className="text-center">جاري تحميل توصياتك...</p>
            </section>
        );
    }

    if (!recommendedProducts || recommendedProducts.length === 0) {
        return null;
    }

    return (
        <AnimatedSection>
            <section className="mb-20">
              <h2 className="text-3xl font-bold text-center mb-10 text-[var(--foreground)]">اخترنا لكِ 💖</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {recommendedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
        </AnimatedSection>
    );
}