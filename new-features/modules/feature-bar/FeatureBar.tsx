import { Headphones, RefreshCw, ShieldCheck, Truck, Zap } from 'lucide-react';
import React from 'react';

interface FeatureItem {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
}

const features: FeatureItem[] = [
    {
        icon: Truck,
        title: 'Free Shipping',
        description: 'On orders over $50',
    },
    {
        icon: Zap,
        title: '2 Day Delivery',
        description: 'Fast and reliable',
    },
    {
        icon: ShieldCheck,
        title: 'Official Warranty',
        description: '100% genuine products',
    },
    {
        icon: RefreshCw,
        title: 'Easy Returns',
        description: '30-day return policy',
    },
    {
        icon: Headphones,
        title: '24/7 Support',
        description: 'Always here to help',
    },
];

export default function FeaturesBar() {
    return (
        <section className="w-full bg-[#f8f9fa] py-6 px-4">
            <div className="max-w-7xl mx-auto bg-white rounded-3xl p-6 md:p-8 border border-gray-100/70 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className={`flex items-center gap-4 w-full pt-4 sm:pt-0 lg:px-6 first:pt-0 first:pl-0 last:pr-0 
                  ${index % 2 === 0 ? 'sm:pr-4' : 'sm:pl-4'} 
                  lg:first:pl-0 lg:last:pr-0 lg:pl-6 lg:pr-6`}
                            >
                                {/* Circular Icon Wrapper */}
                                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-[#F4F5F7] text-gray-800">
                                    <Icon className="w-5 h-5 stroke-[2]" />
                                </div>

                                {/* Text Content */}
                                <div className="flex flex-col min-w-0">
                                    <h3 className="text-sm font-bold text-gray-900 leading-tight truncate">
                                        {feature.title}
                                    </h3>
                                    <p className="text-xs font-medium text-gray-400 mt-0.5 whitespace-nowrap">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
