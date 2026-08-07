'use client';

import { Product } from '@/types/for-trending-products';
import { ShoppingBag, Star } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const formatRatingCount = (count: number): string => {
        if (count >= 1000) {
            return `(${(count / 1000).toFixed(1)}K)`;
        }
        return `(${count})`;
    };

    const imageSrc =
        product.imageUrls?.[0] || 'https://via.placeholder.com/300';

    return (
        <div className="group relative flex flex-col justify-between rounded-3xl bg-white p-4 transition-all duration-300 hover:shadow-lg border border-gray-100/80">
            {/* Product Image */}
            <div className="relative mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F8F9FA]">
                <Image
                    src={imageSrc}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Product Info */}
            <div className="flex flex-1 flex-col justify-between space-y-2">
                <h3 className="line-clamp-1 text-sm font-semibold text-gray-800 transition-colors group-hover:text-black">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1">
                    <div className="flex items-center text-amber-400">
                        {Array.from({ length: 5 }).map((_, index) => {
                            const fillPercentage = Math.max(
                                0,
                                Math.min(
                                    100,
                                    (product.averageRating - index) * 100,
                                ),
                            );

                            return (
                                <div
                                    key={index}
                                    className="relative text-gray-200"
                                >
                                    <Star className="h-3.5 w-3.5 fill-current" />
                                    {fillPercentage > 0 && (
                                        <div
                                            className="absolute top-0 left-0 overflow-hidden text-amber-400"
                                            style={{
                                                width: `${fillPercentage}%`,
                                            }}
                                        >
                                            <Star className="h-3.5 w-3.5 fill-current" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <span className="text-xs font-medium text-gray-400">
                        {formatRatingCount(product.ratingCount)}
                    </span>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between pt-1">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-bold text-gray-900">
                            ${(product.offerPrice ?? product.price).toFixed(2)}
                        </span>
                        {product.offerPrice && (
                            <span className="text-xs text-gray-400 line-through">
                                ${product.price.toFixed(2)}
                            </span>
                        )}
                    </div>

                    <button
                        onClick={() => onAddToCart?.(product)}
                        aria-label={`Add ${product.name} to cart`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-colors duration-200 hover:bg-black hover:text-white"
                    >
                        <ShoppingBag className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
