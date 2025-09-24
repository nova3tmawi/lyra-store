"use client";

import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/lib/api/products";
import Link from "next/link";

export default function CategoryRibbon() {
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  return (
    <div className="border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap py-3">
          {categories?.map((category) => (
            <Link 
              key={category.slug} 
              href={`/shop/${category.slug}`}
              className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}