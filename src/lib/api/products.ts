import productsData from '@/_data/products.json';
import { Product } from '@/types';

export const getProductsByCategory = async (categorySlug: string): Promise<Product[]> => {
  console.log(`Fetching products for category: ${categorySlug}`);
  
  // محاكاة تأخير الشبكة
  await new Promise(resolve => setTimeout(resolve, 500)); 

  const allProducts: Product[] = productsData;
  const categoryProducts = allProducts.filter(p => p.categorySlug === categorySlug);

  if (categoryProducts.length === 0) {
    // في API حقيقي، قد يتم إرجاع خطأ 404 هنا
    console.warn(`No products found for category: ${categorySlug}`);
  }

  return categoryProducts;
};

export const getProductById = async (productId: string): Promise<Product | undefined> => {
  console.log(`Fetching product with ID: ${productId}`);
  await new Promise(resolve => setTimeout(resolve, 500));
  const allProducts: Product[] = productsData;
  const product = allProducts.find(p => p.id.toString() === productId);
  return product;
}

export type Category = {
  name: string;
  slug: string;
};

export const getCategories = async (): Promise<Category[]> => {
  console.log('Fetching all categories');
  await new Promise(resolve => setTimeout(resolve, 300));
  const allProducts: Product[] = productsData;
  const categories = [...new Map(allProducts.map(p => 
    [p.categorySlug, { name: p.category, slug: p.categorySlug }]
  )).values()];
  return categories;
}

export const getBestSellers = async (): Promise<Product[]> => {
    console.log('Fetching best sellers');
    await new Promise(resolve => setTimeout(resolve, 700));
    const allProducts: Product[] = productsData;
    return allProducts.filter(p => p.isFeatured);
}

// --- الدالة الجديدة التي تمت إضافتها ---
export type CustomerImage = {
  src: string;
  productId: number;
  productName: string;
  productImage: string;
};

// هذه دالة وهمية تحاكي استدعاء API لجلب كل صور المراجعات
export const getAllCustomerImages = async (): Promise<CustomerImage[]> => {
  console.log('Fetching all customer images');
  await new Promise(resolve => setTimeout(resolve, 600));
  const allProducts: Product[] = productsData;

  const allImages = allProducts.flatMap(product => 
    (product.reviews || [])
    .flatMap(review => review.images || [])
    .map(imageSrc => ({
        src: imageSrc,
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrls[0]
    }))
  );

  return allImages;
}
// --- نهاية الدالة الجديدة ---
export const getSuperDeals = async (): Promise<Product[]> => {
    console.log('Fetching super deals');
    await new Promise(resolve => setTimeout(resolve, 800));
    const allProducts: Product[] = productsData;
    // For this demo, we'll just take some products that have an originalPrice (implying a discount)
    return allProducts.filter(p => p.originalPrice !== null).slice(0, 8);
}

export const getRecommendedProducts = async (categorySlugs: string[]): Promise<Product[]> => {
  console.log('Fetching recommended products based on:', categorySlugs);
  
  if (categorySlugs.length === 0) {
    return [];
  }

  await new Promise(resolve => setTimeout(resolve, 400));
  
  const allProducts: Product[] = productsData;

  const recommended = allProducts.filter(p => 
    categorySlugs.includes(p.categorySlug) && !p.isFeatured
  );
  
  // خلط المنتجات وعرض 4 فقط
  const shuffled = recommended.sort(() => 0.5 - Math.random()).slice(0, 4);
  return shuffled;
}