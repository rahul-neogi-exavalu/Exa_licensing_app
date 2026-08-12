import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FDECEE",
          100: "#FBD5D9",
          200: "#F5A9B1",
          300: "#EE7C89",
          400: "#E14A5B",
          500: "#D0102A",
          600: "#B30E25",
          700: "#8F0B1D",
          800: "#6B0815",
          900: "#47050E",
        },
        ink: {
          50: "#F6F6F7",
          100: "#E7E7E9",
          200: "#C7C7CB",
          300: "#A0A0A6",
          400: "#71717A",
          500: "#4B4B52",
          600: "#34343A",
          700: "#232327",
          800: "#161618",
          900: "#0C0C0D",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(12, 12, 13, 0.06), 0 8px 24px -8px rgba(12, 12, 13, 0.10)",
        card: "0 1px 2px rgba(12,12,13,0.04), 0 12px 32px -12px rgba(208,16,42,0.18)",
        glow: "0 0 0 1px rgba(208,16,42,0.12), 0 20px 60px -20px rgba(208,16,42,0.35)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #D0102A 0%, #8F0B1D 100%)",
        "brand-radial": "radial-gradient(circle at 30% 20%, rgba(208,16,42,0.25), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-16px) translateX(8px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(14px) translateX(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        float: "float 8s ease-in-out infinite",
        "float-slow": "float-slow 11s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
