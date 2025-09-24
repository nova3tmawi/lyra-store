// src/types/index.ts

type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
  images?: string[];
};

type Attribute = {
  name: string; 
  value: string; 
};

export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number | null;
  imageUrls: string[];
  category: string;
  categorySlug: string;
  description: string;
  expertChoice?: string; // <-- تمت إضافة هذا السطر
  rating: number;
  packageId?: number;
  isPackage?: boolean;
  isOrderBump?: boolean;
  isFeatured?: boolean;
  hasGoldenSeal?: boolean;
  reviews: Review[];
  attributes?: Attribute[];
  stock?: number;
  salesCount?: number;
  viewersCount?: number;
};