"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const REVIEWS = [
    {
        name: "ALEXA P.",
        role: "VERIFIED BUYER",
        quote: "The architectural fit of the blazer is unlike anything else in my archive. It feels like a second skin with a discipline of its own.",
        x: "-20%",
        start: 0,
        end: 0.4
    },
    {
        name: "MARCUS T.",
        role: "VERIFIED BUYER",
        quote: "Corase captures the brutalist energy I've been looking for. The distressed details on the pearls tee are intentional and perfect.",
        x: "25%",
        start: 0.15,
        end: 0.55
    },
    {
        name: "SARAH J.",
        role: "VERIFIED BUYER",
        quote: "Minimalism met with high-impact design. The shopping experience was seamless, and the quality is tangible.",
        x: "-30%",
        start: 0.3,
        end: 0.7
    },
    {
        name: "ELIAS K.",
        role: "VERIFIED BUYER",
        quote: "Shipping was incredibly fast. The packaging alone feels like a collector's item. RITUAL is the new standard.",
        x: "15%",
        start: 0.45,
        end: 0.85
    },
    {
        name: "NINA L.",
        role: "VERIFIED BUYER",
        quote: "A true masterclass in contemporary streetwear. The silhouette is sharp and the materials are obviously premium.",
        x: "5%",
        start: 0.6,
        end: 1
    }
];

const CustomerReviews = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Apply spring for smooth, momentum-based scrolling feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section 
            ref={sectionRef}
            className="relative h-[400vh] bg-ash"
        >
            {/* Sticky Container for Static Background */}
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                {/* Background Branding (Static) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                    <span className="text-[40vw] font-black tracking-tighter">ARCHIVE</span>
                </div>

                {/* Central Heading (Static) */}
                <div className="z-10 text-center px-4">
                    <span className="block text-[10px] font-black uppercase tracking-[0.5em] mb-4 text-black/40">
                        WHAT CUSTOMERS SAY
                    </span>
                    <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] max-w-4xl mx-auto">
                        OVER 500 <br />
                        <span className="text-ritual-outline">HAPPY REVIEWS</span>
                    </h2>
                </div>

                {/* Moving Review Cards Container */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    {REVIEWS.map((review, index) => {
                        // Map the smooth scroll progress to a Y translation
                        const y = useTransform(
                            smoothProgress, 
                            [review.start, review.end], 
                            ["120vh", "-120vh"]
                        );
                        
                        return (
                            <motion.div
                                key={index}
                                style={{ 
                                    y, 
                                    opacity: 1, // Full visibility as requested
                                    left: `calc(50% + ${review.x})`,
                                    translateX: "-50%" 
                                }}
                                className="absolute top-0 z-20 w-80 p-8 bg-white border border-black/10 pointer-events-auto shadow-2xl shadow-black/5"
                            >
                                <div className="mb-6 opacity-20">
                                    <svg width="24" height="20" viewBox="0 0 24 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 20V10H6C6 4 4 2 0 0V0C8 0 10 4 10 10V20H0ZM14 20V10H20C20 4 18 2 14 0V0C22 0 24 4 24 10V20H14Z" fill="black"/>
                                    </svg>
                                </div>
                                
                                <p className="text-sm italic leading-relaxed text-black/80 mb-8 font-serif">
                                    &quot;{review.quote}&quot;
                                </p>
                                
                                <div className="pt-6 border-t border-black/5">
                                    <h4 className="text-[10px] font-black tracking-widest mb-1">{review.name}</h4>
                                    <span className="text-[9px] font-bold text-black/30 uppercase tracking-tighter">
                                        {review.role}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Mobile View - Standard Scroll */}
            <div className="md:hidden relative z-30 bg-ash py-24 border-t border-black/5">
                <div className="container px-6 flex flex-col gap-8">
                     {REVIEWS.map((review, index) => (
                        <div key={index} className="p-8 bg-white border border-black/5">
                             <p className="text-sm italic leading-relaxed text-black/80 mb-8 font-serif">
                                &quot;{review.quote}&quot;
                            </p>
                            <div className="pt-6 border-t border-black/5">
                                <h4 className="text-[10px] font-black tracking-widest mb-1">{review.name}</h4>
                                <span className="text-[9px] font-bold text-black/30 uppercase tracking-tighter">
                                    {review.role}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomerReviews;
