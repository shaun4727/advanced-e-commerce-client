'use client';

import { heroSlides } from '@/components/home-page/constants';
import { Button } from '@/components/ui/button';
import { useUser } from '@/context/UserContext';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const { setIsLoading } = useUser();

    const heroSection = useRef(null);

    useGSAP(
        () => {
            gsap.fromTo(
                heroSection.current,
                {
                    y: 30,
                    opacity: 0,
                    autoAlpha: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    autoAlpha: 1,
                    duration: 0.8,
                    delay: 0.4,
                    ease: 'power3.out',
                },
            );
        },
        { scope: heroSection },
    );

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide(
            (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
        );
    };

    useEffect(() => {
        setIsLoading(true);
    }, []);

    const currentHero = heroSlides[currentSlide];

    return (
        <section className="w-full flex justify-center py-6 px-4 bg-[#F8F9FA]">
            {/* Main Hero Container set to ~80% width (w-full lg:w-[82%] max-w-7xl) */}
            <div
                ref={heroSection}
                className="relative w-full lg:w-[82%] max-w-7xl rounded-3xl bg-[#F4F5F7] overflow-hidden opacity-0 min-h-[550px] flex flex-col"
            >
                {/* Background Image covering the whole area */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={currentHero?.image || '/placeholder.svg'}
                        alt={currentHero?.title || 'Hero Image'}
                        fill
                        className="object-cover object-right transition-all duration-500"
                        priority
                    />
                </div>

                {/* Content Overlay (Ensuring everything stays on top of the image) */}
                <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col h-full flex-grow justify-between">
                    {/* Left Content Area (Constrained width to match design) */}
                    <div className="max-w-xl space-y-6 lg:mt-4">
                        {/* Badge / Top Text */}
                        {currentHero?.topText && (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-800 shadow-sm text-xs font-semibold text-white w-max">
                                <span className="text-green-500">❖</span>
                                <span>{currentHero.topText}</span>
                            </div>
                        )}

                        {/* Main Title */}
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
                            {currentHero?.title}
                        </h1>

                        {/* Subtitle */}
                        <p className="text-sm md:text-base text-gray-500 font-normal max-w-md leading-relaxed">
                            {currentHero?.subtitle}
                        </p>

                        {/* CTA Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link href="/products">
                                <Button
                                    size="lg"
                                    className="bg-[#D2F34C] hover:bg-[#c2e438] text-black font-bold px-6 py-6 rounded-full text-sm flex items-center gap-2 transition-transform duration-200 hover:scale-105 border-0 shadow-none"
                                >
                                    <span>
                                        {currentHero?.buttonText || 'Shop Now'}
                                    </span>
                                    <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                                        <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                                    </div>
                                </Button>
                            </Link>

                            <Link href="/products">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-6 py-6 rounded-full text-sm border-0 shadow-sm"
                                >
                                    Explore Collection
                                </Button>
                            </Link>
                        </div>

                        {/* Social Proof / Trusted Users */}
                        <div className="pt-8 flex flex-col gap-2">
                            <p className="text-xs font-medium text-gray-500">
                                Trusted by 50,000+ customers
                            </p>
                            <div className="flex items-center -space-x-2">
                                <Image
                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                                    alt="User"
                                    width={32}
                                    height={32}
                                    className="rounded-full border-2 border-white object-cover"
                                />
                                <Image
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                                    alt="User"
                                    width={32}
                                    height={32}
                                    className="rounded-full border-2 border-white object-cover"
                                />
                                <Image
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                                    alt="User"
                                    width={32}
                                    height={32}
                                    className="rounded-full border-2 border-white object-cover"
                                />
                                <Image
                                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80"
                                    alt="User"
                                    width={32}
                                    height={32}
                                    className="rounded-full border-2 border-white object-cover"
                                />
                                <div className="w-8 h-8 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center border-2 border-white z-10 relative">
                                    50K+
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Pagination & Navigation Controls (Aligned to the bottom right) */}
                    <div className="mt-auto w-full flex justify-end items-end pt-10">
                        <div className="flex items-center gap-6">
                            {/* Slide Dots Indicator */}
                            <div className="flex items-center space-x-2">
                                {heroSlides.map((_, index) => (
                                    <button
                                        key={index}
                                        aria-label={`Go to slide ${index + 1}`}
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            index === currentSlide
                                                ? 'w-6 bg-gray-900'
                                                : 'w-2 bg-gray-300 hover:bg-gray-400'
                                        }`}
                                        onClick={() => setCurrentSlide(index)}
                                    />
                                ))}
                            </div>

                            {/* Left/Right Round Navigation Arrows */}
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-10 w-10 rounded-full bg-white hover:bg-gray-100 text-gray-800 shadow-sm border border-gray-200/50"
                                    onClick={prevSlide}
                                    aria-label="Previous Slide"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-10 w-10 rounded-full bg-white hover:bg-gray-100 text-gray-800 shadow-sm border border-gray-200/50"
                                    onClick={nextSlide}
                                    aria-label="Next Slide"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
