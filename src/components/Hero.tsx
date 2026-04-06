"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&q=80&auto=format&fit=crop"
          alt="Techwear hero background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F12]/70 via-[#0F0F12]/50 to-[#0F0F12]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F12]/60 via-transparent to-[#0F0F12]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start pt-32 pb-20 mt-10 sm:mt-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 border border-[#B11226]/40 rounded-full px-4 py-1.5 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#B11226] animate-pulse" />
          <span className="text-[#A1A1AA] text-xs font-medium tracking-widest uppercase">New Collection 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-none tracking-tight max-w-4xl"
        >
          ENGINEERED
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B11226] to-[#D61F3A]">
            FOR THE
          </span>
          <br />
          FUTURE.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[#A1A1AA] text-base sm:text-lg max-w-xl leading-relaxed"
        >
          Premium techwear crafted for those who move with purpose. 
          Where function meets uncompromising design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col xs:flex-row items-start xs:items-center gap-4"
        >
          <a
            href="#products"
            className="bg-[#B11226] hover:bg-[#D61F3A] text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(177,18,38,0.4)] text-sm tracking-wide"
          >
            Shop Collection
          </a>
          <a
            href="#about"
            className="border border-white/20 hover:border-[#B11226]/60 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide"
          >
            Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
