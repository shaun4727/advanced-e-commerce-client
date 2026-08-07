'use client';

import { Product, VisibleSlidesConfig } from '@/types/for-trending-products';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CustomSlider } from '../../../components/ui/core/custom-slider';
import { ProductCard } from './product-cards';

type TabType = 'popular' | 'topRated' | 'newArrival';

interface BestSellersSectionProps {
    products: Product[];
    visibleSlides?: VisibleSlidesConfig;
    onAddToCart?: (product: Product) => void;
    viewAllHref?: string;
}

export default function BestSellersSection({
    products,
    visibleSlides = { mobile: 1, sm: 2, md: 3, lg: 4, xl: 4 }, // Configurable column density from outside
    onAddToCart,
    viewAllHref = '/products',
}: BestSellersSectionProps) {
    const [activeTab, setActiveTab] = useState<TabType>('popular');

    // Filter and sort products based on selected tab
    const sortedProducts = useMemo(() => {
        const list = [...products];

        switch (activeTab) {
            case 'popular':
                return list.sort((a, b) => b.stock - a.stock);
            case 'topRated':
                return list.sort((a, b) => b.averageRating - a.averageRating);
            case 'newArrival':
                return list.sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime(),
                );
            default:
                return list;
        }
    }, [products, activeTab]);

    const tabs: { id: TabType; label: string }[] = [
        { id: 'popular', label: 'Popular' },
        { id: 'topRated', label: 'Top Rated' },
        { id: 'newArrival', label: 'New Arrival' },
    ];

    return (
        <section className="w-full rounded-3xl bg-[#F4F5F7]/60 p-6 md:p-8">
            {/* Header Container */}
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-extrabold tracking-tight text-gray-900 md:text-2xl">
                    Best Sellers
                </h2>
                <Link
                    href={viewAllHref}
                    className="group inline-flex items-center gap-1 text-sm font-semibold text-gray-500 transition-colors hover:text-black"
                >
                    View All
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
            </div>

            {/* Custom Tab Selector */}
            <div className="mb-6 inline-flex rounded-full bg-transparent p-1">
                <div className="flex gap-1.5">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`rounded-full px-5 py-2 text-xs md:text-sm font-semibold transition-all duration-200 ${
                                activeTab === tab.id
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Slider Render */}
            <CustomSlider
                items={sortedProducts}
                visibleSlides={visibleSlides}
                gap={16}
                renderItem={(product) => (
                    <ProductCard product={product} onAddToCart={onAddToCart} />
                )}
            />
        </section>
    );
}
