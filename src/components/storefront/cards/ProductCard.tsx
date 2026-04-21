"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/context/CartContext";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel";

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    const images = product.images && product.images.length > 0
        ? product.images
        : [product.image];

    useEffect(() => {
        if (!api) return;

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer flex flex-col gap-4"
        >
            <div className="relative aspect-[3/4] bg-[#EDEDED] overflow-hidden group border border-black/5">
                <Carousel
                    setApi={setApi}
                    className="w-full h-full"
                    opts={{ loop: true }}
                >
                    <CarouselContent className="-ml-0 h-full">
                        {images.map((img, index) => (
                            <CarouselItem key={index} className="pl-0 h-full flex items-center justify-center">
                                <Link
                                    href={`/product/${product.id}`}
                                    className="relative w-full h-full block transition-transform hover:scale-105 duration-700"
                                >
                                    <Image
                                        src={img}
                                        alt={`${product.name} - image ${index + 1}`}
                                        fill
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                        className="object-cover"
                                        priority={index === 0}
                                    />
                                </Link>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    {images.length > 1 && (
                        <>
                            <div className="absolute top-1/2 -translate-y-1/2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <CarouselPrevious className="relative left-0 translate-x-0 h-8 w-8 rounded-none border-black/10 bg-white/80 hover:bg-white text-black" />
                            </div>
                            <div className="absolute top-1/2 -translate-y-1/2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <CarouselNext className="relative right-0 translate-x-0 h-8 w-8 rounded-none border-black/10 bg-white/80 hover:bg-white text-black" />
                            </div>

                            {/* Dot Indicators */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                                {images.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            api?.scrollTo(i);
                                        }}
                                        className={`w-1 h-1 transition-all duration-300 ${current === i + 1 ? "bg-black w-3" : "bg-black/20"
                                            }`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </Carousel>
            </div>

            <div className="flex flex-col gap-1">
                <h3 className="text-[10px] font-black tracking-[0.2em] uppercase truncate">
                    {product.name}
                </h3>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest text-[#555]">
                        ${product.price.toFixed(2)}
                    </span>
                    <Link
                        href={`/product/${product.id}`}
                        className="text-[9px] font-black uppercase tracking-tighter hover:text-primary transition-colors"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
