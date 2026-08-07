import { getAllCategories } from '@/services/Category';
import { ICategory } from '@/types';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const ShopByCategory = async () => {
    const { data: categories } = await getAllCategories();

    return (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8 md:mb-10">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                    Shop by Category
                </h2>
                <Link
                    href="/products"
                    className="group flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                    View All Categories
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Categories Grid - Fully Responsive */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-5">
                {/* Slicing to 8 to exactly match the visual layout in your reference image */}
                {categories.slice(0, 8).map((category: ICategory) => (
                    <Link
                        key={category._id}
                        href={`/products?category=${category._id}`}
                        className="group flex flex-col items-center justify-center p-6 bg-[#F8F9FA] rounded-[24px] hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-transparent hover:border-gray-100 transition-all duration-300 ease-out"
                    >
                        <div className="relative w-20 h-20 md:w-24 md:h-24 mb-4 flex items-center justify-center">
                            <Image
                                src={category.icon}
                                alt={category.name}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12vw"
                                className="object-contain group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 ease-out drop-shadow-sm"
                            />
                        </div>
                        <span className="text-sm font-semibold text-gray-800 text-center group-hover:text-black transition-colors duration-200 line-clamp-1 w-full">
                            {category.name}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
};
