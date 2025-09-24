"use client";

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getRecommendedProducts } from '@/lib/api/products';

const MAX_RECENT_CATEGORIES = 3;

export const usePersonalization = () => {
    const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

    useEffect(() => {
        // This part still needs to run on the client to get data from localStorage
        const storedCategories = JSON.parse(localStorage.getItem('recentlyViewedCategories') || '[]') as string[];
        setRecentlyViewed(storedCategories);
    }, []);

    const { data: recommendedProducts, isLoading } = useQuery({
        queryKey: ['recommendedProducts', recentlyViewed],
        queryFn: () => getRecommendedProducts(recentlyViewed),
        enabled: recentlyViewed.length > 0, // Only run the query if there are categories to fetch
    });

    const trackCategoryView = (categorySlug: string) => {
        let currentViewed = JSON.parse(localStorage.getItem('recentlyViewedCategories') || '[]') as string[];
        
        currentViewed = currentViewed.filter(slug => slug !== categorySlug);
        currentViewed.unshift(categorySlug);

        if (currentViewed.length > MAX_RECENT_CATEGORIES) {
            currentViewed.pop();
        }

        localStorage.setItem('recentlyViewedCategories', JSON.stringify(currentViewed));
        setRecentlyViewed(currentViewed); // Update state to trigger refetch
    };

    return { recommendedProducts, isLoading, trackCategoryView };
};