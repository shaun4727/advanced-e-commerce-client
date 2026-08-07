'use client';

import {
    Facebook,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    Twitter,
    Youtube,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef } from 'react';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const footerSections = {
    contactUs: {
        title: 'CONTACT US',
        content: {
            address: {
                line1: 'ThemesGround, 789 Main rd,',
                line2: 'Anytown, CA 12345 USA',
            },
            phones: ['+(888) 123-4567', '+(888) 456-7890'],
            email: 'flipmart@themesground.com',
        },
    },
    customerService: {
        title: 'CUSTOMER SERVICE',
        links: [
            { name: 'My Account', href: '/account' },
            { name: 'Order History', href: '/orders' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Specials', href: '/specials' },
            { name: 'Help Center', href: '/help' },
        ],
    },
    corporation: {
        title: 'CORPORATION',
        links: [
            { name: 'About us', href: '/about' },
            { name: 'Customer Service', href: '/customer-service' },
            { name: 'Company', href: '/company' },
            { name: 'Investor Relations', href: '/investors' },
            { name: 'Advanced Search', href: '/search' },
        ],
    },
    whyChooseUs: {
        title: 'WHY CHOOSE US',
        links: [
            { name: 'Shopping Guide', href: '/shopping-guide' },
            { name: 'Blog', href: '/blog' },
            { name: 'Company', href: '/company' },
            { name: 'Investor Relations', href: '/investors' },
            { name: 'Contact Us', href: '/contact' },
        ],
    },
};

const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
    { name: 'Youtube', icon: Youtube, href: 'https://youtube.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
];

const paymentMethods = [
    { name: 'Visa', logo: 'Visa' },
    { name: 'Mastercard', logo: 'Mast' },
    { name: 'PayPal', logo: 'PayP' },
    { name: 'Amex', logo: 'Amex' },
];

export default function FooterSection() {
    const footerSectionRef = useRef(null);

    useEffect(() => {
        // 1. Initial refresh
        ScrollTrigger.refresh();

        // 2. Refresh after a short delay to account for
        // Next.js hydration and image rendering
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                isDesktop: '(min-width: 768px)',
                isMobile: '(max-width: 767px)',
            },
            (context) => {
                const { isDesktop } = context.conditions || {};

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: footerSectionRef.current,
                        start: isDesktop ? 'top bottom-=10' : 'top 75%',
                        once: true,
                    },
                });

                tl.from('.footer-section', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    delay: 0.2,
                    ease: 'power3.out',
                });
            },
        );
        return () => mm.revert();
    }, []);

    return (
        <footer
            className="w-full bg-gray-900 text-gray-300"
            ref={footerSectionRef}
        >
            {/* Main Footer Content */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 footer-section">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Contact Us - Takes up more space on desktop */}
                    <div className="lg:col-span-4 space-y-6">
                        <h4 className="text-lg font-bold text-white uppercase tracking-wider">
                            {footerSections.contactUs.title}
                        </h4>
                        <div className="space-y-4">
                            {/* Address */}
                            <div className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-[#D2F34C] mt-0.5 flex-shrink-0" />
                                <div className="text-sm leading-relaxed text-gray-400">
                                    <p>
                                        {
                                            footerSections.contactUs.content
                                                .address.line1
                                        }
                                    </p>
                                    <p>
                                        {
                                            footerSections.contactUs.content
                                                .address.line2
                                        }
                                    </p>
                                </div>
                            </div>

                            {/* Phone Numbers */}
                            <div className="flex items-start space-x-3">
                                <Phone className="h-5 w-5 text-[#D2F34C] mt-0.5 flex-shrink-0" />
                                <div className="text-sm space-y-1 text-gray-400">
                                    {footerSections.contactUs.content.phones.map(
                                        (phone, index) => (
                                            <p key={index}>
                                                <Link
                                                    href={`tel:${phone}`}
                                                    className="hover:text-white transition-colors"
                                                >
                                                    {phone}
                                                </Link>
                                            </p>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-[#D2F34C] flex-shrink-0" />
                                <Link
                                    href={`mailto:${footerSections.contactUs.content.email}`}
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    {footerSections.contactUs.content.email}
                                </Link>
                            </div>

                            {/* Contact Us Button */}
                            <div className="pt-4">
                                <Button
                                    variant="outline"
                                    className="border-[#D2F34C] text-[#D2F34C] hover:bg-[#D2F34C] hover:text-black font-semibold rounded-full px-6 transition-all"
                                >
                                    Contact us
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Customer Service */}
                    <div className="lg:col-span-3 space-y-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            {footerSections.customerService.title}
                        </h4>
                        <ul className="space-y-3">
                            {footerSections.customerService.links.map(
                                (link, index) => (
                                    <li key={index}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200 block"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>

                    {/* Corporation */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            {footerSections.corporation.title}
                        </h4>
                        <ul className="space-y-3">
                            {footerSections.corporation.links.map(
                                (link, index) => (
                                    <li key={index}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200 block"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>

                    {/* Why Choose Us */}
                    <div className="lg:col-span-3 space-y-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            {footerSections.whyChooseUs.title}
                        </h4>
                        <ul className="space-y-3">
                            {footerSections.whyChooseUs.links.map(
                                (link, index) => (
                                    <li key={index}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-white hover:pl-1 transition-all duration-200 block"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 footer-section">
                <Separator className="bg-gray-800" />
            </div>

            {/* Bottom Footer */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 footer-section">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                    {/* Social Media Links */}
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-400">
                            Follow Us:
                        </span>
                        <div className="flex space-x-2">
                            {socialLinks.map((social) => {
                                const IconComponent = social.icon;
                                return (
                                    <Link
                                        key={social.name}
                                        href={social.href}
                                        className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#D2F34C] hover:text-black transition-all duration-200"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                    >
                                        <IconComponent className="h-4 w-4" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-400">
                            We Accept:
                        </span>
                        <div className="flex space-x-2">
                            {paymentMethods.map((method) => (
                                <div
                                    key={method.name}
                                    className="h-8 px-2 bg-white rounded flex items-center justify-center"
                                >
                                    <span className="text-[10px] text-gray-800 font-bold uppercase">
                                        {method.logo}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Copyright & Legal */}
                    <div className="text-center lg:text-right flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-end gap-2">
                        <p className="text-sm text-gray-400">
                            © {new Date().getFullYear()} EMART. All rights
                            reserved.
                        </p>
                        <div className="flex flex-wrap justify-center space-x-4">
                            <Link
                                href="/privacy"
                                className="text-xs text-gray-500 hover:text-white transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="text-xs text-gray-500 hover:text-white transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
