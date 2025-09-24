import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PersonalizedProducts from "@/components/home/PersonalizedProducts";
import BestSellers from "@/components/home/BestSellers";
import CategoryRibbon from "@/components/home/CategoryRibbon";
import ShopByCategory from "@/components/home/ShopByCategory";
import ProductCarousel from "@/components/home/ProductCarousel";

const instagramPosts = [
  { id: 1, imageUrl: "/images/product-1.png", productLink: "/products/1" },
  { id: 2, imageUrl: "/images/product-2.png", productLink: "/products/2" },
  { id: 3, imageUrl: "/images/product-3.png", productLink: "/products/3" },
  { id: 4, imageUrl: "/images/product-1.png", productLink: "/products/4" },
];

export default function HomePage() {
  return (
    <>
      <CategoryRibbon />
      <div className="container mx-auto px-4 py-12">
        <AnimatedSection>
          <section className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
              اكتشفي سر جمالك الطبيعي
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-[var(--muted)]">
              منتجات مختارة بعناية لتحقيق أفضل النتائج التي تستحقينها.
            </p>
          </section>
        </AnimatedSection>

        <ShopByCategory />

        <ProductCarousel />

        <BestSellers />

        <PersonalizedProducts />

        <AnimatedSection>
          <section>
            <h2 className="text-3xl font-bold text-center mb-10 text-[var(--foreground)]">
              #LYRAInRealLife
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {instagramPosts.map((post) => (
                <Link key={post.id} href={post.productLink}>
                  <div className="group relative aspect-square bg-white rounded-lg overflow-hidden shadow-sm">
                    <Image 
                      src={post.imageUrl}
                      alt="LYRA product on Instagram"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <p className="text-white font-bold text-center">تسوقي الإطلالة</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--primary)] hover:underline"
              >
                  تابعينا على انستغرام &rarr;
              </a>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </>
  );
}