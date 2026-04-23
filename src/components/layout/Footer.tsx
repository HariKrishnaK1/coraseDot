import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
    return (
        <footer className="bg-ash text-black pt-24 pb-12 overflow-hidden border-t border-black/5">
            <div className="container mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 mb-32">
                    
                    {/* Column 1: SHOP */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Shop</h4>
                        <ul className="flex flex-col gap-4">
                            <li><Link href="/shop" className="text-xs font-medium hover:opacity-50 transition-opacity">Shop all</Link></li>
                            <li><Link href="/shop?filter=bestsellers" className="text-xs font-medium hover:opacity-50 transition-opacity">Bestsellers</Link></li>
                            <li><Link href="/shop?filter=new" className="text-xs font-medium hover:opacity-50 transition-opacity">New arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Column 2: BRAND */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Brand</h4>
                        <ul className="flex flex-col gap-4">
                            <li><Link href="/about" className="text-xs font-medium hover:opacity-50 transition-opacity">About us</Link></li>
                            <li><Link href="/blog" className="text-xs font-medium hover:opacity-50 transition-opacity">Blog</Link></li>
                            <li><Link href="/shipping" className="text-xs font-medium hover:opacity-50 transition-opacity">Shipping & Returns</Link></li>
                            <li><Link href="/fit-guide" className="text-xs font-medium hover:opacity-50 transition-opacity">Fit guide</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: CONNECT */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Connect</h4>
                        <ul className="flex flex-col gap-4">
                            <li><a href="#" className="text-xs font-medium hover:opacity-50 transition-opacity">Instagram</a></li>
                            <li><a href="#" className="text-xs font-medium hover:opacity-50 transition-opacity">TikTok</a></li>
                            <li><a href="#" className="text-xs font-medium hover:opacity-50 transition-opacity">Facebook</a></li>
                            <li><a href="/contact" className="text-xs font-medium hover:opacity-50 transition-opacity">Contact us</a></li>
                        </ul>
                    </div>

                    {/* Column 4: NEWSLETTER */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Get on the list</h4>
                        <form className="relative border-b border-black pb-2 flex items-center">
                            <input 
                                type="email" 
                                placeholder="Email address" 
                                className="bg-transparent w-full text-xs placeholder-black/40 focus:outline-none py-1"
                            />
                            <button type="submit" className="text-[10px] font-black uppercase hover:opacity-50 transition-opacity ml-4">
                                OK
                            </button>
                        </form>
                    </div>
                </div>

            </div>

            {/* Massive Brand Name - Outside container but responsive scale */}
            <div className="w-full relative py-12 select-none pointer-events-none overflow-hidden">
                <span className="block text-[14vw] md:text-[12vw] font-black tracking-tighter leading-none text-center uppercase">
                    CORASE
                </span>
            </div>

            <div className="container mx-auto">
                {/* Copyright */}
                <div className="flex justify-between items-center text-[10px] font-medium opacity-50 uppercase tracking-widest">
                    <span>© 2026 Corase, Powered by CORASE Archive</span>
                    <span>ESTABLISHED 2026</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
