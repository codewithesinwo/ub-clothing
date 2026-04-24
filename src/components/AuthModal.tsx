"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiCloseLine, RiEyeLine, RiEyeOffLine, RiCheckLine } from "@remixicon/react";
import { useAuth } from "@/context/AuthContext";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: "login" | "signup";
}

export default function AuthModal({ open, onClose, defaultTab = "login" }: AuthModalProps) {
  const { login, signup } = useAuth();
  const [tab, setTab] = useState<"login" | "signup">(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; success: boolean } | null>(null);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const result = await login(loginForm.email, loginForm.password);
    setLoading(false);
    setMessage({ text: result.message, success: result.success });
    if (result.success) setTimeout(() => { onClose(); setMessage(null); }, 1200);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const result = await signup(signupForm.name, signupForm.email, signupForm.password);
    setLoading(false);
    setMessage({ text: result.message, success: result.success });
    if (result.success) setTimeout(() => { onClose(); setMessage(null); }, 1200);
  };

  const handleTabSwitch = (newTab: "login" | "signup") => {
    setTab(newTab);
    setMessage(null);
    setShowPassword(false);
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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-md bg-[#0F0F12] border border-white/10 rounded-2xl overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <div>
                  <h2 className="text-white font-extrabold text-xl tracking-tight">
                    {tab === "login" ? "Welcome Back" : "Create Account"}
                  </h2>
                  <p className="text-[#A1A1AA] text-sm mt-0.5">
                    {tab === "login"
                      ? "Sign in to your UB-CLOTHING account"
                      : "Join the UB-CLOTHING community"}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-[#A1A1AA] hover:text-white transition-colors duration-300"
                  aria-label="Close"
                >
                  <RiCloseLine size={22} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex mx-6 mb-6 bg-white/5 rounded-full p-1">
                {(["login", "signup"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => handleTabSwitch(t)}
                    className={`flex-1 py-2 text-sm font-semibold rounded-full transition-all duration-300 capitalize ${
                      tab === t
                        ? "bg-[#B11226] text-white"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {t === "login" ? "Login" : "Sign Up"}
                  </button>
                ))}
              </div>

              {/* Forms */}
              <div className="px-6 pb-6">
                <AnimatePresence mode="wait">
                  {tab === "login" ? (
                    <motion.form
                      key="login"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleLogin}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label className="text-white text-sm font-medium">Email</label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                          className="bg-white/5 border border-white/10 focus:border-[#B11226]/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-white text-sm font-medium">Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder="Enter your password"
                            value={loginForm.password}
                            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 focus:border-[#B11226]/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300 pr-11"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white transition-colors duration-300"
                          >
                            {showPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                          </button>
                        </div>
                      </div>

                      {message && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium ${
                            message.success
                              ? "bg-emerald-600/10 border border-emerald-600/30 text-emerald-400"
                              : "bg-[#B11226]/10 border border-[#B11226]/30 text-red-400"
                          }`}
                        >
                          {message.success && <RiCheckLine size={16} />}
                          {message.text}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#B11226] hover:bg-[#D61F3A] disabled:opacity-60 text-white font-semibold py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm mt-1"
                      >
                        {loading ? "Signing in..." : "Login"}
                      </button>

                      <p className="text-center text-[#A1A1AA] text-sm">
                        No account?{" "}
                        <button
                          type="button"
                          onClick={() => handleTabSwitch("signup")}
                          className="text-[#B11226] hover:text-[#D61F3A] font-semibold transition-colors duration-300"
                        >
                          Sign up
                        </button>
                      </p>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="signup"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSignup}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label className="text-white text-sm font-medium">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          value={signupForm.name}
                          onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                          className="bg-white/5 border border-white/10 focus:border-[#B11226]/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-white text-sm font-medium">Email</label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={signupForm.email}
                          onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                          className="bg-white/5 border border-white/10 focus:border-[#B11226]/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-white text-sm font-medium">Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            placeholder="Min. 6 characters"
                            value={signupForm.password}
                            onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 focus:border-[#B11226]/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#A1A1AA] focus:outline-none transition-colors duration-300 pr-11"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white transition-colors duration-300"
                          >
                            {showPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                          </button>
                        </div>
                      </div>

                      {message && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium ${
                            message.success
                              ? "bg-emerald-600/10 border border-emerald-600/30 text-emerald-400"
                              : "bg-[#B11226]/10 border border-[#B11226]/30 text-red-400"
                          }`}
                        >
                          {message.success && <RiCheckLine size={16} />}
                          {message.text}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#B11226] hover:bg-[#D61F3A] disabled:opacity-60 text-white font-semibold py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm mt-1"
                      >
                        {loading ? "Creating account..." : "Create Account"}
                      </button>

                      <p className="text-center text-[#A1A1AA] text-sm">
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => handleTabSwitch("login")}
                          className="text-[#B11226] hover:text-[#D61F3A] font-semibold transition-colors duration-300"
                        >
                          Login
                        </button>
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}