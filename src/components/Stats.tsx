"use client";

import { motion, Variants } from "framer-motion";
import {
  RiUserLine,
  RiShoppingBagLine,
  RiStarLine,
  RiCustomerService2Line,
  RiShieldCheckLine,
} from "@remixicon/react";

const stats = [
  { icon: RiUserLine, value: "50K+", label: "Customers Worldwide" },
  { icon: RiShoppingBagLine, value: "200+", label: "Premium Products" },
  { icon: RiStarLine, value: "4.9", label: "Average Rating" },
  { icon: RiCustomerService2Line, value: "24H", label: "Customer Support" },
  { icon: RiShieldCheckLine, value: "Lifetime", label: "Warranty" },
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
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Stats() {
  return (
    <section className="w-full py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex flex-col items-center text-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#B11226] group-hover:border-[#B11226]/40 group-hover:bg-[#B11226]/5 transition-all duration-300">
                <stat.icon size={20} />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-[#A1A1AA] text-xs sm:text-sm font-medium tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}