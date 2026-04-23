"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const CARDS = [
    {
        id: "tops-1",
        title: "Rise to the top: architectural blazers, sleek camis and effortlessly distressed tees fit every mood and occasion.",
        buttonText: "SHOP TOPS",
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto,w_1200/corase/products/cyber-tee",
        href: "/shop?category=tops"
    },
    {
        id: "tops-2",
        title: "Minimalist silhouettes designed for the contemporary archive. Every stitch serves a purpose.",
        buttonText: "EXPLORE KNITS",
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto,w_1200/corase/products/void-tee",
        href: "/shop?category=knitwear"
    },
    {
        id: "tops-3",
        title: "High-contrast fabrics meeting architectural discipline. The final layer of yours.",
        buttonText: "SHOP OUTERWEAR",
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto,w_1200/corase/products/neon-tee",
        href: "/shop?category=jackets"
    }
];

const ShopTopsCarousel = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto">
                <Carousel 
                    className="w-full relative"
                    opts={{ loop: true }}
                >
                    <CarouselContent className="-ml-0">
                        {CARDS.map((card) => (
                            <CarouselItem key={card.id} className="pl-0 min-h-[70vh] flex flex-col md:flex-row bg-[#F5F5F5] border border-black/5 overflow-hidden">
                                {/* Text Content */}
                                <div className="w-full md:w-1/3 p-12 md:p-16 flex flex-col justify-start gap-12 bg-white">
                                    <motion.div 
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <p className="text-black text-sm md:text-base leading-relaxed font-bold uppercase tracking-tight max-w-xs">
                                            {card.title}
                                        </p>
                                        <Link href={card.href} className="btn-corase w-fit">
                                            {card.buttonText}
                                        </Link>
                                    </motion.div>
                                </div>

                                {/* Featured Image */}
                                <motion.div 
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: "easeOut" }}
                                    className="flex-1 relative min-h-[400px] md:min-h-full bg-ash"
                                >
                                    <Image
                                        src={card.image}
                                        alt={card.buttonText}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    
                                    {/* Visual Hint Stripes (Architectural) */}
                                    <div className="absolute right-0 top-0 h-full w-20 flex pointer-events-none opacity-10">
                                        <div className="w-px h-full bg-black mx-auto" />
                                        <div className="w-px h-full bg-black mx-auto" />
                                    </div>
                                </motion.div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    
                    {/* Minimalist Controls */}
                    <div className="absolute bottom-12 right-12 flex gap-4 z-20">
                        <CarouselPrevious className="relative left-0 translate-x-0 h-10 w-10 rounded-none border-black hover:bg-black hover:text-white transition-all" />
                        <CarouselNext className="relative right-0 translate-x-0 h-10 w-10 rounded-none border-black hover:bg-black hover:text-white transition-all" />
                    </div>
                </Carousel>
            </div>
        </section>
    );
};

export default ShopTopsCarousel;
