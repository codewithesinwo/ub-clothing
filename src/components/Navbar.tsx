"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenuLine, RiCloseLine, RiShoppingBagLine, RiUserLine, RiLogoutBoxLine } from "@remixicon/react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Newsletter", href: "#newsletter" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openLogin = () => {
    setAuthTab("login");
    setAuthOpen(true);
    setMenuOpen(false);
  };

  const openSignup = () => {
    setAuthTab("signup");
    setAuthOpen(true);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-9 left-0 right-0 z-50 flex justify-center px-4 pt-5">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full max-w-5xl rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 border border-white/10 ${ 
            scrolled
              ? "bg-[#0F0F12]/90 backdrop-blur-md shadow-lg"
              : "bg-transparent backdrop-blur-sm"
          }`}
        >
          {/* Logo */}
          <a href="#" className="text-white font-extrabold text-xl tracking-widest uppercase">
            DRAYVN
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative text-[#A1A1AA] hover:text-white text-sm font-medium tracking-wide transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#B11226] group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-300"
                >
                  <div className="w-7 h-7 rounded-full bg-[#B11226]/20 border border-[#B11226]/40 flex items-center justify-center">
                    <RiUserLine size={14} className="text-[#B11226]" />
                  </div>
                  <span className="text-white font-semibold">{user?.name.split(" ")[0]}</span>
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-10 w-48 bg-[#0F0F12] border border-white/10 rounded-2xl p-2 shadow-xl"
                    >
                      <div className="px-3 py-2 border-b border-white/5 mb-1">
                        <p className="text-white text-sm font-semibold">{user?.name}</p>
                        <p className="text-[#A1A1AA] text-xs mt-0.5">{user?.email}</p>
                      </div>
                      <button
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-[#A1A1AA] hover:text-white hover:bg-white/5 rounded-xl text-sm transition-all duration-200"
                      >
                        <RiLogoutBoxLine size={16} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <button
                  onClick={openLogin}
                  className="text-[#A1A1AA] hover:text-white text-sm font-medium tracking-wide transition-colors duration-300"
                >
                  Login
                </button>
                <button
                  onClick={openSignup}
                  className="bg-[#B11226] hover:bg-[#D61F3A] text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5"
                >
                  Sign Up
                </button>
              </>
            )}

            {/* Cart Icon with Badge */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-[#A1A1AA] hover:text-white transition-colors duration-300"
              aria-label="Open cart"
            >
              <RiShoppingBagLine size={20} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-[#B11226] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>

          {/* Mobile Right Side */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-[#A1A1AA] hover:text-white transition-colors duration-300"
              aria-label="Open cart"
            >
              <RiShoppingBagLine size={20} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-[#B11226] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-1"
              aria-label="Toggle menu"
            >
              {menuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-20 left-4 right-4 bg-[#0F0F12]/95 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-5"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#A1A1AA] hover:text-white text-base font-medium tracking-wide transition-colors duration-300 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex items-center gap-4 pt-2">
                {isAuthenticated ? (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-white text-sm font-semibold">{user?.name}</span>
                    <button
                      onClick={() => { logout(); setMenuOpen(false); }}
                      className="flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm transition-colors duration-300"
                    >
                      <RiLogoutBoxLine size={16} />
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={openLogin}
                      className="text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-300"
                    >
                      Login
                    </button>
                    <button
                      onClick={openSignup}
                      className="bg-[#B11226] hover:bg-[#D61F3A] text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Auth Modal */}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultTab={authTab}
      />
    </>
  );
}