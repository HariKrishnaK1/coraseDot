"use client";

import React from "react";
import ProductCard from "@/components/storefront/cards/ProductCard";
import { Product } from "@/context/CartContext";

const LATEST_PRODUCTS: Product[] = [
    {
        id: "1", name: "PEARLS IN CHAOS FITTED TEE", price: 1800,
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/cyber-tee",
        images: [
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/cyber-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/acid-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/void-tee"
        ],
        description: "Architectural fit with distressed metal detailing.", color: "#C85D4D",
        variants: [{ size: "S", stock: 10 }, { size: "M", stock: 10 }, { size: "L", stock: 10 }],
        sizes: ["S", "M", "L"], isNewDrop: true, isFeatured: true,
    },
    {
        id: "2", name: "BONDING ROSE BLAZER", price: 2800,
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/acid-tee",
        images: [
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/acid-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/cyber-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/void-tee"
        ],
        description: "Structured blazer with hand-crafted silk rose motifs.", color: "#000000",
        variants: [{ size: "M", stock: 5 }, { size: "L", stock: 5 }],
        sizes: ["M", "L"], isNewDrop: true, isFeatured: true,
    },
    {
        id: "3", name: "PEARLS DISRUPTION T-SHIRT", price: 980,
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/neon-tee",
        images: [
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/neon-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/cyber-tee"
        ],
        description: "Relaxed fit with disrupted pearl embroidery.", color: "#F5F5F5",
        variants: [{ size: "S", stock: 2 }, { size: "M", stock: 5 }],
        sizes: ["S", "M"], isNewDrop: true, isFeatured: false,
    },
    {
        id: "4", name: "WRAPPED IN ROSES TROUSERS", price: 1350,
        image: "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/void-tee",
        images: [
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/void-tee",
            "https://res.cloudinary.com/dg0juhz7e/image/upload/f_auto,q_auto/corase/products/acid-tee"
        ],
        description: "High-waisted architectural trousers.", color: "#000000",
        variants: [{ size: "M", stock: 10 }, { size: "L", stock: 10 }],
        sizes: ["M", "L"], isNewDrop: true, isFeatured: false,
    },
];

const LatestArrivals = () => {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-4xl font-black mb-16 tracking-tighter uppercase">
                    Latest Arrivals
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {LATEST_PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestArrivals;
