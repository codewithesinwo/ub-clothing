"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import {
  RiCloseLine,
  RiAddLine,
  RiSubtractLine,
  RiDeleteBinLine,
  RiWhatsappLine,
  RiShoppingCartLine,
} from "@remixicon/react";

const WHATSAPP_NUMBER = "2348000000000"; // Replace with owner's WhatsApp number

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, removeFromCart, increaseQty, decreaseQty, totalItems, totalPrice, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const itemLines = cart
      .map((item) => `• ${item.title} x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`)
      .join("\n");

    const message = `Hello DRAYVN! I would like to place an order:\n\n${itemLines}\n\n*Total: $${totalPrice.toFixed(2)}*\n\nPlease confirm availability and payment details. Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0F0F12] border-l border-white/10 z-[100] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <RiShoppingCartLine size={20} className="text-[#B11226]" />
                <h2 className="text-white font-bold text-lg tracking-tight">
                  Your Cart
                </h2>
                {totalItems > 0 && (
                  <span className="bg-[#B11226] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-[#A1A1AA] hover:text-white transition-colors duration-300"
                aria-label="Close cart"
              >
                <RiCloseLine size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
                  <RiShoppingCartLine size={48} className="text-white/10" />
                  <p className="text-[#A1A1AA] text-sm text-center">
                    Your cart is empty.
                    <br />
                    Add some pieces to get started.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-[#1A1A1F]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-white font-semibold text-sm leading-snug">
                          {item.title}
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#A1A1AA] hover:text-red-400 transition-colors duration-300 shrink-0"
                          aria-label="Remove item"
                        >
                          <RiDeleteBinLine size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 border border-white/10 rounded-full px-2 py-1">
                          <button
                            onClick={() => decreaseQty(item.id)}
                            className="text-[#A1A1AA] hover:text-white transition-colors duration-300"
                            aria-label="Decrease quantity"
                          >
                            <RiSubtractLine size={14} />
                          </button>
                          <span className="text-white text-sm font-semibold w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            className="text-[#A1A1AA] hover:text-white transition-colors duration-300"
                            aria-label="Increase quantity"
                          >
                            <RiAddLine size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="text-[#B11226] font-bold text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-6 border-t border-white/5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#A1A1AA] text-sm font-medium">
                    Total ({totalItems} item{totalItems > 1 ? "s" : ""})
                  </span>
                  <span className="text-white font-extrabold text-xl">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide"
                >
                  <RiWhatsappLine size={20} />
                  Checkout via WhatsApp
                </button>

                <button
                  onClick={clearCart}
                  className="w-full text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-300"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}