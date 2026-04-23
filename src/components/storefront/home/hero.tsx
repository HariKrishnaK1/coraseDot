"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";

const Hero = () => {
    return (
        <section className="relative h-[80vh] bg-primary overflow-hidden">
            {/* Top Navigation Overlay - Absolute so it doesn't push content down */}
            <div className="absolute top-0 left-0 w-full z-20">
                <Navbar isStatic={true} />
            </div>

            <div className="container h-full flex flex-col justify-between relative z-10 py-24 md:py-32">
                {/* Middle Content */}
                <div className="flex flex-col justify-center flex-1">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-black text-sm md:text-base leading-relaxed font-bold uppercase tracking-tight max-w-md"
                    >
                        Fashion for the wild at heart. Build your capsule collection and adorn
                        it with iconic pieces to create a style that&apos;s uniquely yours.
                    </motion.p>
                </div>

                {/* Huge Bottom Title */}
                <div className="w-full">
                    <motion.span
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "circOut" }}
                        className="text-black text-[14vw] md:text-[15vw] select-none font-black block leading-none pb-4 tracking-tighter relative z-30"
                    >
                        CORASE
                    </motion.span>
                </div>
            </div>
        </section>
    );
};

export default Hero;