/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0F0F12",
        "red-primary": "#B11226",
        "red-hover": "#D61F3A",
        "red-deep": "#8B0E1E",
        "text-primary": "#F5F5F7",
        "text-muted": "#A1A1AA",
      },
      fontFamily: {
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      screens: {
        xs: "320px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
      boxShadow: {
        "red-glow": "0 0 20px rgba(177, 18, 38, 0.4)",
        "red-glow-lg": "0 0 40px rgba(177, 18, 38, 0.3)",
      },
    },
  },
  plugins: [],
};