'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function PromoBanners() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;

            // Staggered slide-up animation for the cards
            gsap.fromTo(
                '.promo-card',
                {
                    y: 60,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2, // Delays the second card slightly for a cascading effect
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                },
            );
        },
        { scope: sectionRef },
    );

    return (
        <section
            ref={sectionRef}
            className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Card: X-Bud Pro */}
                <div className="promo-card group relative bg-[#F8F9FA] rounded-3xl overflow-hidden flex flex-col sm:flex-row items-center border border-gray-100 min-h-[280px]">
                    {/* Content */}
                    <div className="relative z-10 w-full sm:w-1/2 p-8 md:p-10 flex flex-col justify-center h-full">
                        <span className="text-xs font-semibold text-gray-500 mb-2 tracking-wide">
                            New Gen
                        </span>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight leading-none">
                            X-Bud Pro
                        </h3>
                        <p className="text-sm text-gray-500 mb-6 max-w-[200px] leading-relaxed">
                            Redefining Sound Performance
                        </p>
                        <Link
                            href="/products/x-bud-pro"
                            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors w-max"
                        >
                            Shop Now
                            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <ArrowRight className="w-3 h-3" />
                            </div>
                        </Link>
                    </div>

                    {/* Image Wrapper */}
                    <div className="relative w-full sm:w-1/2 h-48 sm:h-full flex items-center justify-end sm:absolute sm:right-0 sm:bottom-0 sm:top-0">
                        {/* Note: Replace with your actual earbud image path */}
                        <div className="relative w-[120%] h-[120%] right-[-10%] sm:right-[-5%] sm:top-[5%]">
                            <Image
                                src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&auto=format&fit=crop&q=80"
                                alt="X-Bud Pro Earbuds"
                                fill
                                className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Card: Virtual Reality */}
                <div className="promo-card group relative bg-[#F8F9FA] rounded-3xl overflow-hidden flex flex-col sm:flex-row items-center border border-gray-100 min-h-[280px]">
                    {/* Content */}
                    <div className="relative z-10 w-full sm:w-[55%] p-8 md:p-10 flex flex-col justify-center h-full">
                        <span className="text-xs font-semibold text-gray-500 mb-2 tracking-wide">
                            Experience Next Level
                        </span>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight leading-none">
                            Virtual Reality
                        </h3>
                        <p className="text-sm text-gray-500 mb-6 max-w-[220px] leading-relaxed">
                            Immersive World. Unstoppable You.
                        </p>
                        <Link
                            href="/products/vr-headset"
                            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors w-max"
                        >
                            Explore Now
                            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <ArrowRight className="w-3 h-3" />
                            </div>
                        </Link>
                    </div>

                    {/* Image Wrapper */}
                    <div className="relative w-full sm:w-[45%] h-56 sm:h-full flex items-center justify-end sm:absolute sm:right-0 sm:bottom-0 sm:top-0">
                        {/* Note: Replace with your actual VR headset image path */}
                        <div className="relative w-full h-full right-[-5%] top-[-5%] sm:right-[-10%] sm:top-[5%]">
                            <Image
                                src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&auto=format&fit=crop&q=80"
                                alt="Virtual Reality Headset"
                                fill
                                className="object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500 ease-out mix-blend-multiply"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
