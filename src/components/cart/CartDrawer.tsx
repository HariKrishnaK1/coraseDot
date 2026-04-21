"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const CartDrawer: React.FC = () => {
    const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity, totalPrice } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.5, ease: 'circOut' }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[1001] shadow-2xl flex flex-col border-l border-black/10"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-black flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <ShoppingBag className="text-black" size={24} />
                                <h2 className="text-xl font-black tracking-widest text-black uppercase">
                                    YOUR BAG
                                </h2>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-black/40 hover:text-black transition-colors">
                                <X size={28} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                                    <ShoppingBag size={64} className="mb-4 text-black" />
                                    <p className="font-black tracking-[0.2em] text-[10px] text-black">BAG IS EMPTY</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-6 group">
                                        <div className="relative w-24 h-32 bg-[#F5F5F5] overflow-hidden flex-shrink-0">
                                            <Image 
                                                src={item.image} 
                                                alt={item.name} 
                                                fill
                                                sizes="96px"
                                                className="object-contain p-2"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-xs font-black text-black uppercase tracking-tight leading-tight">{item.name}</h3>
                                                <button 
                                                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                                                    className="text-black/20 hover:text-primary transition-colors"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                            <p className="text-[10px] font-bold text-black/40 mb-3 uppercase tracking-widest leading-loose">SIZE: {item.selectedSize} — ${item.price.toFixed(2)}</p>
                                            <div className="flex items-center space-x-4">
                                                <div className="flex items-center border border-black/10">
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                                                        className="h-8 w-8 flex items-center justify-center text-black/40 hover:text-black"
                                                    ><Minus size={10} /></button>
                                                    <span className="text-[12px] font-black text-black w-8 text-center">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                                                        className="h-8 w-8 flex items-center justify-center text-black/40 hover:text-black"
                                                    ><Plus size={10} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-8 bg-white border-t border-black space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold text-black/40 uppercase tracking-[0.2em]">
                                        <span>Subtotal</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-black text-black uppercase tracking-tight">
                                        <span>Total</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>
                                <a
                                    href="/checkout"
                                    onClick={() => setIsOpen(false)}
                                    className="btn-ritual w-full flex items-center justify-center space-x-4"
                                >
                                    <span>CHECKOUT</span>
                                    <ArrowRight size={16} />
                                </a>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
