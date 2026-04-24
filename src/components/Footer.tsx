"use client";

import { motion } from "framer-motion";
import {
  RiInstagramLine,
  RiTwitterXLine,
  RiTiktokLine,
  RiYoutubeLine,
  RiArrowRightLine,
} from "@remixicon/react";

const footerLinks = {
  Shop: ["New Arrivals", "Jackets", "Pants", "Hoodies", "Accessories"],
  Company: ["About Us", "Careers", "Press", "Sustainability", "Contact"],
  Support: ["FAQ", "Shipping", "Returns", "Size Guide", "Warranty"],
};

const socialLinks = [
  { icon: RiInstagramLine, href: "#", label: "Instagram" },
  { icon: RiTwitterXLine, href: "#", label: "Twitter" },
  { icon: RiTiktokLine, href: "#", label: "TikTok" },
  { icon: RiYoutubeLine, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <a href="#" className="text-white font-extrabold text-2xl tracking-widest uppercase">
              UB-CLOTHING
            </a>
            <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-xs">
              Premium techwear engineered for the future. Built for those who
              move with purpose and demand the best.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#B11226]/40 hover:bg-[#B11226]/10 transition-all duration-300"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>


          </div>

          {/* Links Columns */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="flex flex-col gap-4">
                <h4 className="text-white font-bold text-sm tracking-widest uppercase">
                  {category}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[#A1A1AA] hover:text-white text-sm transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A1A1AA] text-xs">
            © 2026 UB-CLOTHING. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#A1A1AA] hover:text-white text-xs transition-colors duration-300">
              Built By Emmanuel
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}