"use client";

import React from "react";
import { motion } from "framer-motion";

const BrandMarquee = () => {
    return (
        <section className="bg-black py-6 md:py-8 overflow-hidden border-y border-white/10">
            <div className="flex whitespace-nowrap">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex gap-12 md:gap-24 items-center pr-12 md:pr-24"
                >
                    {[...Array(10)].map((_, i) => (
                        <span
                            key={i}
                            className="text-white text-4xl md:text-6xl font-black italic uppercase tracking-tighter"
                        >
                            CORASE
                        </span>
                    ))}
                </motion.div>

                {/* Second clone for seamless loop */}
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex gap-12 md:gap-24 items-center pr-12 md:pr-24"
                >
                    {[...Array(10)].map((_, i) => (
                        <span
                            key={i}
                            className="text-white text-4xl md:text-6xl font-black italic uppercase tracking-tighter"
                        >
                            RITUAL
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default BrandMarquee;
