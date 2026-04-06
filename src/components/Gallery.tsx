"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { RiInstagramLine } from "@remixicon/react";

const images = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-2",
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-1",
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-1",
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-1",
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-1",
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&q=80&auto=format&fit=crop",
        span: "col-span-1 row-span-1",
    },
];

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function Gallery() {
    return (
        <section className="w-full py-24 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
                >
                    <div>
                        <span className="text-[#B11226] text-xs font-semibold tracking-widest uppercase">
                            Instagram
                        </span>
                        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                            Follow Our World
                        </h2>
                        <p className="mt-3 text-[#A1A1AA] text-base">
                            @drayvn — Join the community
                        </p>
                    </div>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 border border-white/10 hover:border-[#B11226]/40 text-[#A1A1AA] hover:text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[#B11226]/5 w-fit"
                    >
                        <RiInstagramLine size={18} />
                        Follow on Instagram
                    </a>
                </motion.div>

                {/* Gallery Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 sm:grid-cols-3 grid-rows-2 gap-3 sm:gap-4 h-[400px] sm:h-[500px] lg:h-[600px]"
                >
                    {images.map((image) => (
                        <motion.div
                            key={image.id}
                            variants={itemVariants}
                            className={`${image.span} relative overflow-hidden rounded-2xl bg-[#1A1A1F] group cursor-pointer`}
                        >
                            <Image
                                src={image.src}
                                alt={`DRAYVN Instagram ${image.id}`}
                                fill
                                sizes="(max-width: 640px) 50vw, 33vw"
                                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                unoptimized
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-[#0F0F12]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="flex flex-col items-center gap-2">
                                    <RiInstagramLine size={28} className="text-white" />
                                    <span className="text-white text-xs font-semibold tracking-widest uppercase">
                                        View Post
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}