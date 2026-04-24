"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiCloseLine } from "@remixicon/react";

const messages = [
  "Free shipping on all orders over $150 — Worldwide",
  "New Collection 2026 is now live — Shop Now",
  "Lifetime Warranty on every UB-CLOTHING piece",
  "Sustainable. Minimal. Engineered for the Future.",
];

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#B11226] h-9 flex items-center justify-center px-4">
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-white text-xs sm:text-sm font-medium tracking-widest text-center uppercase"
          >
            {messages[current]}
          </motion.p>
        </AnimatePresence>

        <button
          onClick={() => setVisible(false)}
          aria-label="Close announcement"
          className="absolute right-0 text-white/70 hover:text-white transition-colors duration-300"
        >
          <RiCloseLine size={16} />
        </button>
      </div>
    </div>
  );
}