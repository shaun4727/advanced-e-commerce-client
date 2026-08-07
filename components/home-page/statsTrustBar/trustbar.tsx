import { RefreshCw, ShieldCheck, Star, Users } from 'lucide-react';
import React from 'react';

interface StatItem {
    icon: React.ComponentType<{ className?: string }>;
    metric: string;
    label: string;
}

const stats: StatItem[] = [
    {
        icon: Users,
        metric: '50,000+',
        label: 'Happy Customers',
    },
    {
        icon: Star,
        metric: '4.9/5',
        label: 'Average Rating',
    },
    {
        icon: ShieldCheck,
        metric: '100+',
        label: 'Premium Brands',
    },
    {
        icon: RefreshCw,
        metric: '30 Days',
        label: 'Easy Returns',
    },
];

export default function StatsTrustBar() {
    return (
        <section className="w-full bg-[#f8f9fa] py-6 px-4">
            <div className="max-w-7xl mx-auto bg-white rounded-3xl p-6 md:p-8 border border-gray-100/70 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className={`flex items-center gap-4 w-full pt-4 sm:pt-0 lg:px-8 first:pt-0 
                  ${index % 2 === 0 ? 'sm:pr-4' : 'sm:pl-4'} 
                  lg:first:pl-0 lg:last:pr-0`}
                            >
                                {/* Soft Round Icon Wrapper */}
                                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-[#F4F5F7] text-gray-800">
                                    <Icon className="w-5 h-5 stroke-[2]" />
                                </div>

                                {/* Stat Content */}
                                <div className="flex flex-col min-w-0">
                                    <span className="text-base font-extrabold text-gray-900 leading-tight">
                                        {stat.metric}
                                    </span>
                                    <span className="text-xs font-medium text-gray-400 mt-0.5 whitespace-nowrap">
                                        {stat.label}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
