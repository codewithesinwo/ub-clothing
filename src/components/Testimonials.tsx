"use client";

import { motion, Variants } from "framer-motion";
import { RiDoubleQuotesL } from "@remixicon/react";

const testimonials = [
  {
    quote:
      "UB-CLOTHING has completely changed how I think about clothing. The quality is unmatched and the fit is absolutely perfect. Worth every penny.",
    name: "Marcus Chen",
    role: "Creative Director, Tokyo",
  },
  {
    quote:
      "I have never worn anything this comfortable and functional at the same time. The smart fabric technology is genuinely next level.",
    name: "Aisha Okonkwo",
    role: "Product Designer, Lagos",
  },
  {
    quote:
      "Every piece I own from UB-CLOTHING still looks brand new after two years. The lifetime warranty is real and the brand stands behind it.",
    name: "Lukas Müller",
    role: "Architect, Berlin",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Testimonials() {
  return (
    <section className="w-full py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#B11226] text-xs font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What People Say
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base leading-relaxed">
            Trusted by creators, designers, and visionaries across the globe.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              className="flex flex-col gap-5 p-6 sm:p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-all duration-300"
            >
              <RiDoubleQuotesL size={28} className="text-[#B11226] opacity-80" />
              <p className="text-[#A1A1AA] text-sm sm:text-base leading-relaxed flex-1">
                {testimonial.quote}
              </p>
              <div className="pt-4 border-t border-white/5">
                <p className="text-white font-semibold text-sm">
                  {testimonial.name}
                </p>
                <p className="text-[#A1A1AA] text-xs mt-0.5">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}