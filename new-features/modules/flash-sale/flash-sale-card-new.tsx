'use client';

import { TrendingProducts } from '@/new-features/modules/trending-products/trending-products';
import { Product } from '@/types/for-trending-products';
import { ArrowUpRight, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCountdown } from '../../../hooks/count-down-hooks';

interface FlashSaleCardProps {
    product: Product;
    // Default to a date far into the future for demo purposes
    endDate?: string;
}

export default function FlashSaleCard({
    product,
    endDate = '2099-12-31T23:59:59',
}: FlashSaleCardProps) {
    const timeLeft = useCountdown(endDate);

    // Dynamic Discount Calculation
    const discountPercentage = product.offerPrice
        ? Math.round(
              ((product.price - product.offerPrice) / product.price) * 100,
          )
        : 0;

    const timeBlocks = [
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Mins' },
        { value: timeLeft.seconds, label: 'Secs' },
    ];

    return (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Flash Sale Column (Left Side) */}
                <div className="lg:col-span-5 xl:col-span-4 flex w-full">
                    <div className="w-full rounded-[24px] bg-[#F8F9FA] p-6 shadow-sm flex flex-col justify-between border border-gray-100">
                        <div>
                            {/* Title */}
                            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">
                                Flash Sale
                            </h2>

                            {/* Badge */}
                            {discountPercentage > 0 && (
                                <div className="mb-5">
                                    <span className="inline-block bg-[#D2F34C] text-black text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                                        {discountPercentage}% OFF
                                    </span>
                                </div>
                            )}

                            {/* Countdown Blocks */}
                            <div className="flex items-center gap-2 lg:gap-3 mb-8">
                                {timeBlocks.map((block, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col items-center justify-center bg-white rounded-xl w-14 h-16 md:w-16 md:h-18 shadow-sm border border-gray-100/50"
                                    >
                                        <span className="text-lg md:text-xl font-bold text-gray-900 leading-none">
                                            {String(block.value).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                        <span className="text-[10px] md:text-xs font-medium text-gray-500 mt-1">
                                            {block.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Split Layout: Image Left, Details Right */}
                        <div className="flex items-center gap-4 mt-auto">
                            {/* Product Image Panel (Left) */}
                            <div className="relative w-[100px] h-[100px] md:w-[120px] md:h-[120px] bg-transparent flex-shrink-0 flex items-center justify-center overflow-hidden mix-blend-multiply">
                                <Image
                                    src={
                                        product.imageUrls?.[0] ||
                                        'https://via.placeholder.com/150'
                                    }
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 768px) 100px, 120px"
                                    className="object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Product Details Panel (Right) */}
                            <div className="flex-1 min-w-0 relative h-full flex flex-col justify-center">
                                {/* Brand & Name */}
                                <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight">
                                    {product.name}
                                </h3>
                                <p className="text-xs text-gray-500 font-medium mt-1">
                                    {product.brand?.name || 'Unbranded'}
                                </p>

                                {/* Star Ratings */}
                                <div className="flex items-center gap-1 mt-1.5">
                                    <div className="flex items-center text-[#FFC107]">
                                        {Array.from({ length: 5 }).map(
                                            (_, index) => (
                                                <Star
                                                    key={index}
                                                    className={`h-3 w-3 ${
                                                        index <
                                                        Math.floor(
                                                            product.averageRating,
                                                        )
                                                            ? 'fill-current'
                                                            : 'text-gray-200 fill-gray-200'
                                                    }`}
                                                />
                                            ),
                                        )}
                                    </div>
                                    <span className="text-[11px] font-semibold text-gray-400">
                                        ({product.ratingCount.toLocaleString()})
                                    </span>
                                </div>

                                {/* Price Layout */}
                                <div className="flex items-baseline gap-2 mt-2">
                                    <span className="text-lg font-extrabold text-gray-900">
                                        $
                                        {(
                                            product.offerPrice ?? product.price
                                        ).toFixed(2)}
                                    </span>
                                    {product.offerPrice && (
                                        <span className="text-xs font-semibold text-gray-400 line-through">
                                            ${product.price.toFixed(2)}
                                        </span>
                                    )}
                                </div>

                                {/* Action Button (Yellow with black arrow to match UI) */}
                                <Link
                                    href={`/products/${product.slug}`}
                                    className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#D2F34C] text-black transition-transform duration-200 hover:scale-110 shadow-sm"
                                    aria-label="View Product Details"
                                >
                                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Best Sellers / Trending Products Column (Right Side) */}
                <div className="lg:col-span-7 xl:col-span-8 w-full">
                    <TrendingProducts />
                </div>
            </div>
        </section>
    );
}
