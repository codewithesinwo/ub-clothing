"use client";

import { motion } from "framer-motion";
import {
  RiStarLine,
  RiShieldCheckLine,
  RiLeafLine,
  RiTruckLine,
  RiAwardLine,
  RiRecycleLine,
} from "@remixicon/react";

const items = [
  { icon: RiStarLine, text: "Premium Quality" },
  { icon: RiTruckLine, text: "Free Returns" },
  { icon: RiShieldCheckLine, text: "Lifetime Warranty" },
  { icon: RiLeafLine, text: "Sustainable" },
  { icon: RiAwardLine, text: "Award Winning" },
  { icon: RiRecycleLine, text: "Zero Waste" },
  { icon: RiStarLine, text: "Premium Quality" },
  { icon: RiTruckLine, text: "Free Returns" },
  { icon: RiShieldCheckLine, text: "Lifetime Warranty" },
  { icon: RiLeafLine, text: "Sustainable" },
  { icon: RiAwardLine, text: "Award Winning" },
  { icon: RiRecycleLine, text: "Zero Waste" },
];

export default function Marquee() {
  return (
    <section className="w-full py-5 border-y border-white/5 overflow-hidden">
      <div className="relative flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex items-center gap-0 shrink-0"
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-8 shrink-0"
            >
              <item.icon size={16} className="text-[#B11226] shrink-0" />
              <span className="text-[#A1A1AA] text-sm font-medium tracking-widest uppercase whitespace-nowrap">
                {item.text}
              </span>
              <span className="ml-8 w-[1px] h-4 bg-white/10" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}