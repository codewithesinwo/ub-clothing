"use client";

import { motion, Variants } from "framer-motion";
import {
  RiFlashlightLine,
  RiLeafLine,
  RiShieldCheckLine,
  RiWindyLine,
  RiRecycleLine,
  RiAwardLine,
} from "@remixicon/react";

const features = [
  {
    icon: RiFlashlightLine,
    title: "Smart Fabric Technology",
    description:
      "Advanced moisture-wicking and temperature-regulating fabrics engineered for peak performance in any environment.",
  },
  {
    icon: RiLeafLine,
    title: "Zero Waste Production",
    description:
      "Every piece is crafted with sustainability at its core. We use recycled materials and carbon-neutral manufacturing processes.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Lifetime Warranty",
    description:
      "Built to last a lifetime. Every UB-CLOTHING piece comes with our unconditional lifetime warranty — no questions asked.",
  },
  {
    icon: RiWindyLine,
    title: "Weatherproof Design",
    description:
      "From urban streets to extreme conditions, our garments are tested to withstand wind, rain, and everything in between.",
  },
  {
    icon: RiRecycleLine,
    title: "Sustainable Materials",
    description:
      "We source only the finest recycled and organic materials, ensuring every piece is as responsible as it is refined.",
  },
  {
    icon: RiAwardLine,
    title: "Award Winning Design",
    description:
      "Recognized globally for design excellence. Our pieces have been featured in leading fashion publications worldwide.",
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

export default function Features() {
  return (
    <section id="features" className="w-full py-24 border-t border-white/5">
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
            Why UB-CLOTHING
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Built Different
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base leading-relaxed">
            Every detail is considered. Every material is chosen with purpose.
            This is what separates UB-CLOTHING from everything else.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group p-6 rounded-2xl border border-white/5 hover:border-[#B11226]/20 bg-white/[0.02] hover:bg-[#B11226]/[0.03] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl border border-white/10 group-hover:border-[#B11226]/30 flex items-center justify-center text-[#B11226] mb-5 transition-all duration-300 group-hover:bg-[#B11226]/10">
                <feature.icon size={22} />
              </div>
              <h3 className="text-white font-bold text-lg tracking-tight mb-2">
                {feature.title}
              </h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}