'use client';

import { getAllBrands } from '@/services/Brand';
import { IBrand } from '@/types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function TopBrands() {
    const sectionRef = useRef<HTMLElement>(null);
    const [topBrands, setTopBrands] = useState<IBrand[]>([]);

    useEffect(() => {
        const getTopBrands = async () => {
            try {
                const { data: allBrands } = await getAllBrands();
                setTopBrands(allBrands);
            } catch (err) {
                console.log('Brands not fetched');
            }
        };
        getTopBrands();
    }, []);

    useEffect(() => {
        const section = sectionRef.current;

        // GSAP Animation: Smooth fade and slide up
        gsap.fromTo(
            section,
            {
                y: 40,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            },
        );
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
        >
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                    Top Brands
                </h2>
                <Link
                    href="/brands"
                    className="group flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                    View All Brands
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Brands Grid - Matches Image Layout Exactly */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 mb-12">
                {topBrands?.slice(0, 8).map((brand: IBrand, index: number) => (
                    <Link
                        href={`/products?brand=${brand._id}`}
                        key={index}
                        className="group flex items-center justify-center p-6 bg-white border border-gray-100/80 rounded-2xl hover:border-gray-200 hover:shadow-sm transition-all duration-300 aspect-[3/2]"
                    >
                        <div className="relative w-full h-full flex items-center justify-center mix-blend-multiply">
                            <img
                                src={brand.logo}
                                alt={`${brand.name} logo`}
                                className="max-w-[80%] max-h-[40px] object-contain opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300 ease-out"
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
