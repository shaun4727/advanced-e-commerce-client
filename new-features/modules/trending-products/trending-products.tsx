'use client';

import { getTrendingProductsApi } from '@/services/ProductServices';
import { Product } from '@/types/for-trending-products'; // Adjust the import path based on your setup
import { useEffect, useState } from 'react';
import BestSellersSection from '../best-seller-section/BestSellersSection';

export const TrendingProducts = () => {
    const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTrendingProducts = async () => {
            try {
                setIsLoading(true);
                const response = await getTrendingProductsApi();
                // Assumes response structure matches your previous destructured { data }
                setTrendingProducts(response?.data || []);
            } catch (err) {
                console.error('Failed to fetch trending products:', err);
                setError('Could not load products. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchTrendingProducts();
    }, []);

    if (isLoading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full rounded-2xl bg-red-50 p-4 text-center text-sm font-medium text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div>
            <BestSellersSection
                products={trendingProducts}
                visibleSlides={{
                    mobile: 1,
                    sm: 2,
                    md: 3,
                    lg: 3,
                    xl: 3,
                }}
                onAddToCart={(product) =>
                    console.log('Added to cart:', product.name)
                }
            />
        </div>
    );
};
