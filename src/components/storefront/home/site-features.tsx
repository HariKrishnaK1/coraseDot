"use client";

import React from "react";
import { Truck, RotateCcw, ShieldCheck, Headset } from "lucide-react";

const FEATURES = [
    {
        icon: Truck,
        title: "Free delivery",
        description: "In most US countries from $100"
    },
    {
        icon: RotateCcw,
        title: "Free returns",
        description: "Up to 30 days to return your items."
    },
    {
        icon: ShieldCheck,
        title: "Payment 100% secured",
        description: "Multiple payment options offered."
    },
    {
        icon: Headset,
        title: "Customer service",
        description: "Monday-Friday: 9AM-4PM"
    }
];

const SiteFeatures = () => {
    return (
        <section className="py-24 bg-white border-t border-black/5">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
                    {FEATURES.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-ash flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                                <feature.icon strokeWidth={1.5} className="w-6 h-6 text-black" />
                            </div>
                            <h3 className="text-sm font-black uppercase tracking-widest mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[11px] font-medium text-black/40 uppercase tracking-tight max-w-[200px] leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SiteFeatures;
