"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaBars } from "@react-icons/all-files/fa/FaBars";
import { FaTimes } from "@react-icons/all-files/fa/FaTimes";

import { motion, AnimatePresence, Variants } from 'motion/react';
import AdmissionPopup, { openAdmissionPopup } from './AdmissionPopup';

export default function Navbar() {
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Feature: Check if we are on the home page for specific styles
    const isHome = pathname === "/";
    const [isScrolled, setIsScrolled] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    // Reset navbar state immediately on page navigation
    useEffect(() => {
        setIsVisible(true);
        setHoveredLink(null);
        setIsMobileMenuOpen(false);
        if (typeof window !== 'undefined') {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > 20);
            setLastScrollY(currentScrollY);
        }
    }, [pathname]);

    useEffect(() => {
        const controlNavbar = () => {
            if (typeof window !== 'undefined') {
                const currentScrollY = window.scrollY;

                // Determine if we've scrolled enough to change background
                if (currentScrollY > 20) {
                    setIsScrolled(true);
                } else {
                    setIsScrolled(false);
                }

                if (currentScrollY > lastScrollY && currentScrollY > 50) { // if scroll down hide the navbar (threshold 50 prevents jitter)
                    setIsVisible(false);
                    setIsMobileMenuOpen(false);
                } else { // if scroll up show the navbar
                    setIsVisible(true);
                }
                setLastScrollY(currentScrollY);
            }
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('scroll', controlNavbar);
            return () => {
                window.removeEventListener('scroll', controlNavbar);
            };
        }
    }, [lastScrollY]);

    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    // Animation variants
    const containerVariants: Variants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    const navLinks = [
        { name: 'Programs', href: '/programs' },
        { name: 'Blog', href: '/blog' },
        { name: 'Events', href: '/events' },
        { name: 'Team', href: '/team' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center ${isVisible ? 'translate-y-0' : '-translate-y-[150%]'} ${isScrolled ? 'bg-white/90 backdrop-blur-xl' : !isHome ? 'bg-white' : 'bg-transparent'}`}>
            <motion.div
                initial={isHome ? "hidden" : "visible"}
                animate="visible"
                variants={containerVariants}
                className={`flex justify-between items-center relative transition-all duration-300 ease-in-out w-full max-w-7xl px-4 sm:px-6 ${isScrolled
                    ? 'h-16 sm:h-18'
                    : 'h-16 sm:h-20 md:h-24'
                    }`}
            >

                {/* Logo - Left Aligned */}
                <motion.div variants={itemVariants} className="shrink-0 flex items-center p-0 m-0">
                    <Link href="/" className="flex items-center p-0 m-0">
                        <Image
                            src="/Logo.png"
                            alt="TarkAI Logo"
                            width={180}
                            height={64}
                            sizes="(max-width: 768px) 150px, 180px"
                            className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-12 sm:h-14' : 'h-12 sm:h-14 md:h-16'}`}
                            priority
                            draggable={false}
                        />
                    </Link>
                </motion.div>

                {/* Navigation Links - Centered (Desktop) */}
                <div
                    className={`hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2 ${isScrolled ? 'gap-0.5 lg:gap-1.5' : 'gap-1 lg:gap-2.5'}`}
                >
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`group relative px-2 lg:px-3 py-2 text-[13px] lg:text-[15px] font-semibold capitalize whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 ${
                                    isActive
                                        ? 'text-[#20A6A8]'
                                        : 'text-[#071518]/80 hover:text-[#20A6A8]'
                                }`}
                            >
                                <span>{link.name}</span>
                                <span
                                    className={`absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#20A6A8] origin-center transition-transform duration-250 ease-out ${
                                        isActive
                                            ? 'scale-x-100'
                                            : 'scale-x-0 group-hover:scale-x-100'
                                    }`}
                                />
                            </Link>
                        );
                    })}
                </div>

                {/* Contact Number & Inquire Now Button - Right Aligned (Desktop) */}
                <motion.div variants={itemVariants} className="hidden md:flex items-center gap-2.5 shrink-0">
                    <a
                        href="tel:+919712358689"
                        className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF7F8] hover:bg-[#D7F0F2] text-[#147A7C] text-[13.5px] font-semibold transition-colors whitespace-nowrap"
                    >
                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>+91 97123 58689</span>
                    </a>
                    <button
                        type="button"
                        onClick={() => openAdmissionPopup()}
                        className="relative group overflow-hidden rounded-full px-5 py-2 text-[13.5px] font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-brand-accent/30 active:scale-95 cursor-pointer whitespace-nowrap"
                    >
                        <span className="absolute inset-0 bg-linear-to-r from-brand-accent to-brand-dark transition-all duration-300 group-hover:scale-110"></span>

                        {/* Infinite Shimmer Wave */}
                        <span className="animate-wave z-10"></span>

                        <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></span>
                        <span className="relative flex items-center gap-1.5 z-20">
                            Inquire Now
                        </span>
                    </button>
                </motion.div>

                {/* Mobile Menu Button */}
                <motion.div variants={itemVariants} className="flex items-center md:hidden">
                    <button
                        suppressHydrationWarning
                        onClick={toggleMobileMenu}
                        className="text-brand-dark hover:text-brand-accent focus:outline-none p-2"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <FaTimes className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" focusable="false" />
                        ) : (
                            <FaBars className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" focusable="false" />
                        )}
                    </button>
                </motion.div>
            </motion.div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className={`md:hidden absolute left-0 right-0 mx-3 sm:mx-4 mt-2 overflow-hidden rounded-3xl bg-white/90 backdrop-blur-2xl border border-white/70 shadow-ios-lg z-40 ${isScrolled ? 'top-16 sm:top-20' : 'top-18 sm:top-22 md:top-24'}`}
                    >
                        <div className="flex flex-col p-3 sm:p-4 space-y-1.5 sm:space-y-2">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`block w-full text-center px-3 py-2 sm:px-4 sm:py-3 rounded-2xl text-[14px] sm:text-[16px] transition-all duration-200 ${isActive
                                            ? 'font-semibold bg-brand-accent/12 text-brand-accent shadow-xs'
                                            : 'font-medium text-brand-dark hover:font-semibold hover:bg-brand-lightest/50 hover:text-brand-accent'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    openAdmissionPopup();
                                }}
                                className="mt-2.5 sm:mt-4 w-full flex justify-center cursor-pointer"
                            >
                                <div className="relative group overflow-hidden px-6 py-2.5 sm:px-8 sm:py-3 rounded-full font-bold text-white shadow-xl transition-all duration-300 active:scale-95 w-full text-center text-[14px] sm:text-[16px]">
                                    <span className="absolute inset-0 bg-linear-to-r from-brand-accent to-brand-dark"></span>
                                    <span className="relative flex items-center justify-center gap-2 z-20">
                                        Inquire Now
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                                    </span>
                                </div>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <AdmissionPopup />
        </nav>
    );
}
