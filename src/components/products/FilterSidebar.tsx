// src/components/products/FilterSidebar.tsx
"use client";

import { Product } from '@/types';
import { useMemo } from 'react';

type FilterSidebarProps = {
  products: Product[];
  selectedFilters: Record<string, string[]>;
  onFilterChange: (filterName: string, value: string) => void;
};

// أيقونة لفتح/إغلاق قسم الفلتر
const ChevronDownIcon = () => (
    <svg className="w-5 h-5 transition-transform" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
);
  
export default function FilterSidebar({ products, selectedFilters, onFilterChange }: FilterSidebarProps) {
  const availableFilters = useMemo(() => {
    const filters = new Map<string, Set<string>>();
    
    products.forEach(product => {
      product.attributes?.forEach(attr => {
        if (!filters.has(attr.name)) {
          filters.set(attr.name, new Set());
        }
        filters.get(attr.name)!.add(attr.value);
      });
    });

    return Array.from(filters.entries()).map(([name, values]) => ({
      name,
      values: Array.from(values).sort(),
    }));
  }, [products]);

  if (availableFilters.length === 0) {
    return null; // لا تعرض أي شيء إذا لم تكن هناك فلاتر لهذه الفئة
  }

  return (
    <aside className="w-full lg:w-64 bg-gray-800 p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-6 text-white">الفلاتر</h3>
      <div className="space-y-6">
        {availableFilters.map(filter => (
          <div key={filter.name}>
            <h4 className="font-semibold mb-3 text-white">{filter.name}</h4>
            <ul className="space-y-2">
              {filter.values.map(value => (
                <li key={value}>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded border-gray-500 text-[var(--primary)] focus:ring-[var(--primary)] bg-gray-700"
                      checked={selectedFilters[filter.name]?.includes(value) || false}
                      onChange={() => onFilterChange(filter.name, value)}
                    />
                    <span className="text-gray-300">{value}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}