"use client";

import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/lib/api/products";
import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "../ui/AnimatedSection";

// Placeholder images for categories - you can replace these later
const categoryImages: { [key: string]: string } = {
  "bikini-care": "/images/product-1.png",
  "daily-routine": "/images/product-3.png",
  "strawberry-skin": "/images/product-2.png",
  "offers": "/images/product-3.png",
};

export default function ShopByCategory() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  if (isLoading) return null;

  return (
    <AnimatedSection>
      <section className="mb-20">
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 justify-center">
          {categories?.map((category) => (
            <Link key={category.slug} href={`/shop/${category.slug}`} className="flex flex-col items-center gap-2 group">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-[var(--primary)] transition-all duration-300 transform group-hover:scale-105">
                <Image
                  src={categoryImages[category.slug] || "/images/product-1.png"}
                  alt={category.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium text-center">{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </AnimatedSection>
  );
}