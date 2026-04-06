"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { RiShoppingCartLine, RiCheckLine } from "@remixicon/react";
import { useCart } from "@/context/CartContext";

const products = [
  {
    id: 1,
    title: "Tactical Shell Jacket",
    price: 289,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Urban Cargo Pants",
    price: 189,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80&auto=format&fit=crop",
    tag: "New",
  },
  {
    id: 3,
    title: "Stealth Hoodie",
    price: 219,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop",
    tag: "Limited",
  },
  {
    id: 4,
    title: "Tech Bomber Jacket",
    price: 349,
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=80&auto=format&fit=crop",
    tag: "New",
  },
  {
    id: 5,
    title: "Modular Vest",
    price: 159,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80&auto=format&fit=crop",
    tag: "New",
  },
  {
    id: 6,
    title: "Ripstop Field Pants",
    price: 199,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: 7,
    title: "Lightweight Shell Top",
    price: 139,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80&auto=format&fit=crop",
    tag: "Sale",
  },
  {
    id: 8,
    title: "Utility Overshirt",
    price: 249,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&q=80&auto=format&fit=crop",
    tag: "Limited",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const tagColors: Record<string, string> = {
  Bestseller: "bg-[#B11226] text-white",
  New: "bg-white/10 text-white",
  Limited: "bg-[#8B0E1E] text-white",
  Sale: "bg-emerald-600 text-white",
};

export default function Products() {
  const { addToCart, cart } = useCart();
  const [added, setAdded] = useState<number | null>(null);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <section id="products" className="w-full py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <span className="text-[#B11226] text-xs font-semibold tracking-widest uppercase">
              Featured Collection
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Signature Pieces
            </h2>
          </div>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group relative flex flex-col"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl bg-[#1A1A1F]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className={`${tagColors[product.tag]} text-xs font-semibold px-3 py-1 rounded-full`}>
                    {product.tag}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4 flex items-start justify-between gap-2">
                <h3 className="text-white font-semibold text-sm sm:text-base tracking-wide">
                  {product.title}
                </h3>
                <span className="text-[#B11226] font-bold text-sm sm:text-base shrink-0">
                  ${product.price}
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(product)}
                className={`mt-3 w-full flex items-center justify-center gap-2 text-sm font-medium py-2.5 rounded-full transition-all duration-300 ${
                  added === product.id
                    ? "bg-emerald-600 text-white border border-emerald-600"
                    : cart.some((i) => i.id === product.id)
                    ? "bg-[#B11226]/10 border border-[#B11226]/40 text-[#B11226] hover:bg-[#B11226]/20"
                    : "border border-white/10 hover:border-[#B11226]/50 text-[#A1A1AA] hover:text-white hover:bg-[#B11226]/5"
                }`}
              >
                {added === product.id ? (
                  <>
                    <RiCheckLine size={16} />
                    Added to Cart
                  </>
                ) : cart.some((i) => i.id === product.id) ? (
                  <>
                    <RiShoppingCartLine size={16} />
                    Add Again
                  </>
                ) : (
                  <>
                    <RiShoppingCartLine size={16} />
                    Add to Cart
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}