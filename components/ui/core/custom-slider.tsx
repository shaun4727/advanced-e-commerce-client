'use client';

import { VisibleSlidesConfig } from '@/types/for-trending-products';
import React, { useCallback, useEffect, useRef, useState } from 'react';

interface CustomSliderProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    visibleSlides?: VisibleSlidesConfig;
    gap?: number;
}

export function CustomSlider<T>({
    items,
    renderItem,
    visibleSlides = { mobile: 1, sm: 2, md: 3, lg: 3, xl: 4 },
    gap = 16,
}: CustomSliderProps<T>) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [slidesToScroll, setSlidesToScroll] = useState(1);

    // Responsive Grid Class mapping for Tailwind dynamic columns
    const getGridColsClass = () => {
        const { mobile = 1, sm = 2, md = 3, lg = 3, xl = 4 } = visibleSlides;
        return `grid-cols-${mobile} sm:grid-cols-${sm} md:grid-cols-${md} lg:grid-cols-${lg} xl:grid-cols-${xl}`;
    };

    const handleScroll = useCallback(() => {
        if (!containerRef.current) return;
        const { scrollLeft, clientWidth } = containerRef.current;
        const newIndex = Math.round(scrollLeft / clientWidth);
        setActiveIndex(newIndex);
    }, []);

    const scrollToIndex = (index: number) => {
        if (!containerRef.current) return;
        const container = containerRef.current;
        const scrollAmount = container.clientWidth * index;
        container.scrollTo({
            left: scrollAmount,
            behavior: 'smooth',
        });
        setActiveIndex(index);
    };

    const totalPages = Math.ceil(items.length / slidesToScroll);

    useEffect(() => {
        const updateSlidesToScroll = () => {
            const width = window.innerWidth;
            if (width >= 1280 && visibleSlides.xl)
                setSlidesToScroll(visibleSlides.xl);
            else if (width >= 1024 && visibleSlides.lg)
                setSlidesToScroll(visibleSlides.lg);
            else if (width >= 768 && visibleSlides.md)
                setSlidesToScroll(visibleSlides.md);
            else if (width >= 640 && visibleSlides.sm)
                setSlidesToScroll(visibleSlides.sm);
            else setSlidesToScroll(visibleSlides.mobile || 1);
        };

        updateSlidesToScroll();
        window.addEventListener('resize', updateSlidesToScroll);
        return () => window.removeEventListener('resize', updateSlidesToScroll);
    }, [visibleSlides]);

    return (
        <div className="relative w-full space-y-6">
            {/* Scrollable Track */}
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth py-1"
                style={{ gap: `${gap}px` }}
            >
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 snap-start transition-all duration-300"
                        style={{
                            width: `calc((100% - ${gap * (slidesToScroll - 1)}px) / ${slidesToScroll})`,
                        }}
                    >
                        {renderItem(item, index)}
                    </div>
                ))}
            </div>

            {/* Slider Pagination Dots */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => scrollToIndex(idx)}
                            aria-label={`Go to slide page ${idx + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                activeIndex === idx
                                    ? 'w-6 bg-gray-900'
                                    : 'w-2 bg-gray-200 hover:bg-gray-400'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
