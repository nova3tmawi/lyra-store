"use client";

import { useQuery } from "@tanstack/react-query";
import { getSuperDeals } from "@/lib/api/products";
import ProductCard from "../products/ProductCard";
import AnimatedSection from "../ui/AnimatedSection";
import Link from "next/link";

export default function ProductCarousel() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['superDeals'],
    queryFn: getSuperDeals,
  });

  if (isLoading) return null;

  return (
    <AnimatedSection>
      <section className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-[var(--foreground)]">Super Deals</h2>
          <Link href="/shop/offers" className="text-sm font-semibold text-[var(--primary)] hover:underline">
            See All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products?.slice(0, 5).map((product) => ( // Show 5 products
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>
    </AnimatedSection>
  );
}