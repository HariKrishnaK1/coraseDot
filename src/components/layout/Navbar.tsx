"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, Heart, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface NavbarProps {
    isStatic?: boolean;
    className?: string;
}
const navLinks = [
    { label: 'SHOP', href: '/shop' },
    { label: 'ABOUT', href: '/about' },
    { label: 'CONTACT', href: '/contact' },
];

const Navbar: React.FC<NavbarProps> = ({ isStatic = false, className }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { totalItems, setIsOpen } = useCart();
    const { totalWishlist } = useWishlist();
    const router = useRouter();

    useEffect(() => {
        if (isStatic) return;
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isStatic]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };


    return (
        <>
            <nav className={cn(
                "w-full z-[100] transition-all duration-500 ease-out px-4 py-4 md:px-6 md:py-6 lg:px-12 lg:py-8",
                !isStatic && "fixed top-0 left-0 right-0",
                isScrolled && !isStatic
                    ? "bg-white/95 backdrop-blur-xl py-3 md:py-4 shadow-sm border-b border-black/5"
                    : "bg-transparent",
                className
            )}>
                <div className="container mx-auto flex items-center justify-between gap-4">

                    {/* Desktop Nav - Left Aligned */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="nav-link !text-black group relative"
                            >
                                {item.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Logo - Centered if needed, but here we can stick to the image pattern or add it small */}
                    <Link href="/" className="md:absolute md:left-1/2 md:-translate-x-1/2">
                        <span className="text-xl font-black tracking-tighter uppercase text-black">
                            CORASE
                        </span>
                    </Link>

                    {/* Right Icons */}
                    <div className="flex items-center gap-6 text-black">
                        {/* Search */}
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="hover:scale-110 transition-transform cursor-pointer"
                            aria-label="Search"
                        >
                            <Search size={20} />
                        </button>

                        {/* Account */}
                        <Link
                            href="/login"
                            className="hidden md:block hover:scale-110 transition-transform"
                            aria-label="Account"
                        >
                            <User size={20} />
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="relative hover:scale-110 transition-transform cursor-pointer"
                            aria-label="Shopping bag"
                        >
                            <ShoppingBag size={20} />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-black text-white text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-none">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Search Overlay - RITUAL Styled */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-md flex items-start justify-center pt-32 px-6"
                        onClick={() => setIsSearchOpen(false)}
                    >
                        <motion.form
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            onSubmit={handleSearch}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl bg-white p-2"
                        >
                            <div className="relative border border-black p-4">
                                <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-black" />
                                <input
                                    autoFocus
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="SEARCH ARCHIVE..."
                                    className="w-full bg-transparent text-black placeholder-black/30 pl-10 pr-10 text-xl font-black uppercase tracking-widest focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setIsSearchOpen(false)}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-black/40 hover:text-black"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </motion.form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu - RITUAL Styled (Terracotta) */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.5, ease: 'circOut' }}
                        className="fixed inset-0 bg-terracotta z-[1000] flex flex-col p-12"
                    >
                        <button
                            className="self-end text-black"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>
                        <div className="flex flex-col mt-20 gap-10">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-5xl font-black tracking-tighter text-black uppercase"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <div className="mt-auto flex flex-col gap-6 pt-12 border-t border-black/10">
                            <Link href="/login" className="text-black text-xs font-black uppercase tracking-widest">Sign In</Link>
                            <Link href="/account?tab=wishlist" className="text-black text-xs font-black uppercase tracking-widest">Wishlist ({totalWishlist})</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
