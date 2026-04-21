"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500); // Allow time for exit animation
        }, 2200);
        return () => clearTimeout(timer);
    }, [onComplete]);

    const letters = "RITUAL".split("");

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center"
                >
                    <div className="flex">
                        {letters.map((letter, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.05,
                                    ease: "circOut"
                                }}
                                className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase"
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </div>
                    
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                        className="h-px w-24 bg-white/20 mt-8 origin-center"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
