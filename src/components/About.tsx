"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RiArrowRightLine } from "@remixicon/react";

export default function About() {
  return (
    <section id="about" className="w-full py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="text-[#B11226] text-xs font-semibold tracking-widest uppercase">
                Our Story
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Designed With
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B11226] to-[#D61F3A]">
                  Purpose.
                </span>
              </h2>
            </div>

            <p className="text-[#A1A1AA] text-base leading-relaxed">
              DRAYVN was born from a simple belief — that clothing should work
              as hard as you do. We set out to create garments that bridge the
              gap between high fashion and technical performance.
            </p>

            <p className="text-[#A1A1AA] text-base leading-relaxed">
              Every piece in our collection is the result of months of research,
              material testing, and obsessive attention to detail. We partner
              with the world&apos;s leading fabric innovators to bring you clothing
              that performs at the highest level.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-white">2019</span>
                <span className="text-[#A1A1AA] text-sm">Year Founded</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-white">12+</span>
                <span className="text-[#A1A1AA] text-sm">Countries Served</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-white">50K+</span>
                <span className="text-[#A1A1AA] text-sm">Happy Customers</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-white">100%</span>
                <span className="text-[#A1A1AA] text-sm">Sustainable</span>
              </div>
            </div>

          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1200&q=80"
              alt="DRAYVN lifestyle"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12]/40 via-transparent to-transparent" />

            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#0F0F12]/80 backdrop-blur-md border border-white/10 rounded-xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#B11226]/20 border border-[#B11226]/30 flex items-center justify-center shrink-0">
                <span className="text-[#B11226] text-lg font-extrabold">D</span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Certified Sustainable Brand
                </p>
                <p className="text-[#A1A1AA] text-xs mt-0.5">
                  Carbon neutral since 2021
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}