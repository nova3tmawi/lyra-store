"use client";

import Link from 'next/link';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useLoyaltyStore } from '@/store/loyaltyStore';
import { Product } from '@/types';
import productsData from '@/../src/_data/products.json';

const PointsIcon = () => (
    <svg className="w-5 h-5 text-yellow-500" xmlns="http://www.w.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
        <path d="M8.29 8.29a.75.75 0 011.06 0l4.5 4.5a.75.75 0 01-1.06 1.06l-4.5-4.5a.75.75 0 010-1.06z" />
    </svg>
);

const SearchResultItem = ({ product, onClick }: { product: Product, onClick: () => void }) => (
  <Link href={`/products/${product.id}`} onClick={onClick} className="flex items-center p-2 hover:bg-gray-100 rounded-md">
    <Image src={product.imageUrls[0]} alt={product.name} width={48} height={48} className="w-12 h-12 object-cover rounded-md mr-4" />
    <div className="text-gray-800">
      <p className="font-semibold">{product.name}</p>
      <p className="text-sm text-[var(--primary)]">{product.price} شيكل</p>
    </div>
  </Link>
);

export default function Navbar() {
  const { items, toggleCart } = useCartStore();
  const { isLoggedIn } = useAuthStore();
  const { availablePoints } = useLoyaltyStore();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filteredProducts = (productsData as Product[]).filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filteredProducts);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchRef]);

  const closeSearch = () => {
    setSearchQuery('');
    setSearchFocused(false);
  }

  return (
    <header className="bg-[var(--dark-background)] shadow-md sticky top-0 z-30">
      <nav className="container mx-auto flex items-center justify-between p-4 gap-4">
        <div className="text-2xl font-bold text-[var(--dark-foreground)] flex-shrink-0">
          <Link href="/">LYRA</Link>
        </div>

        <div className="relative w-full max-w-lg" ref={searchRef}>
          <input 
            type="text"
            placeholder="ابحثي عن منتج..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            className="w-full p-2 border border-white/20 bg-white/10 rounded-full text-[var(--dark-foreground)] placeholder:text-gray-400"
          />
          {isSearchFocused && searchQuery && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg max-h-80 overflow-y-auto p-2 text-right">
              {searchResults.length > 0 ? (
                searchResults.map(product => <SearchResultItem key={product.id} product={product} onClick={closeSearch} />)
              ) : (
                <p className="text-gray-500 p-4">لا توجد نتائج بحث.</p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4 rtl:space-x-reverse flex-shrink-0">
          {isLoggedIn && (
            <div className="hidden sm:flex items-center space-x-1 rtl:space-x-reverse bg-yellow-400/10 text-yellow-400 font-bold px-3 py-1 rounded-full">
              <PointsIcon />
              <span>{availablePoints}</span>
            </div>
          )}
          
          <Link href={isLoggedIn ? "/account" : "/login"} className="text-[var(--dark-foreground)] hover:text-[var(--primary)] transition-colors">
            <span className="text-2xl">👤</span>
          </Link>
          <button 
            id="cart-icon"
            onClick={toggleCart} 
            className="text-[var(--dark-foreground)] hover:text-[var(--primary)] transition-colors relative"
          >
            <span className="text-2xl">🛒</span>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-xs text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};