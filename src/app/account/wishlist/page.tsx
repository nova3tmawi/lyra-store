// src/app/account/wishlist/page.tsx
"use client";

import { useWishlistStore } from "@/store/wishlistStore";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">قائمة المفضلة</h1>
      {items.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-[var(--muted)] mb-4">قائمة مفضلتكِ فارغة حاليًا.</p>
          <Link href="/shop" className="font-bold text-[var(--primary)] hover:underline">
            ابدئي التصفح وأضيفي المنتجات التي تعجبكِ!
          </Link>
        </div>
      )}
    </div>
  );
}