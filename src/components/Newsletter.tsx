"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiArrowRightLine, RiCheckLine, RiMailLine } from "@remixicon/react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter a valid email address to subscribe.");
      return;
    }
    
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a strictly valid email format to subscribe.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // If we have an API route setup with Resend, you'd call it here.
      // Since there's no API key configured, we will simulate a successful network response.
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setSubmitted(true);
    } catch (error) {
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="newsletter" className="w-full py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02]"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#B11226]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#B11226]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 px-8 sm:px-12 lg:px-16 py-14 sm:py-16">

            {/* Left Text */}
            <div className="flex flex-col gap-4 text-center lg:text-left max-w-lg">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <RiMailLine size={18} className="text-[#B11226]" />
                <span className="text-[#B11226] text-xs font-semibold tracking-widest uppercase">
                  Newsletter
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Join the
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B11226] to-[#D61F3A]">
                  Movement.
                </span>
              </h2>
              <p className="text-[#A1A1AA] text-base leading-relaxed">
                Be the first to know about new drops, exclusive offers,
                and behind-the-scenes content from DRAYVN.
              </p>

              {/* Benefits */}
              <div className="flex flex-col sm:flex-row gap-3 mt-2 justify-center lg:justify-start">
                {["Early Access", "Exclusive Deals", "New Drops"].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-1.5">
                    <RiCheckLine size={14} className="text-[#B11226] shrink-0" />
                    <span className="text-[#A1A1AA] text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-auto lg:min-w-[380px]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-4 py-8 px-6 rounded-2xl border border-emerald-600/20 bg-emerald-600/5"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-600/20 border border-emerald-600/30 flex items-center justify-center">
                    <RiCheckLine size={22} className="text-emerald-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">You are in.</p>
                    <p className="text-[#A1A1AA] text-sm mt-1">
                      Welcome to the DRAYVN community.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Enter your email address"
                      className={`w-full bg-white/5 border ${error ? 'border-[#B11226]/80 focus:border-[#B11226]' : 'border-white/10 focus:border-[#B11226]/50'} rounded-full px-6 py-4 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300 pr-14`}
                    />
                  </div>

                  {/* Enhanced Error Message */}
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#B11226] text-sm font-medium px-4">
                          {error}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-[#B11226] hover:bg-[#D61F3A] disabled:opacity-60 text-white font-semibold py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(177,18,38,0.3)] text-sm tracking-wide"
                  >
                    {loading ? (
                      "Subscribing..."
                    ) : (
                      <>
                        Subscribe to Newsletter
                        <RiArrowRightLine size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-[#A1A1AA] text-xs text-center">
                    No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}