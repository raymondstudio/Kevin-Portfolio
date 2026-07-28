/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#08080A",
        void: "#040405",
        surface: {
          DEFAULT: "#121216",
          light: "#1C1C22",
          border: "rgba(255, 255, 255, 0.12)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F3E5AB",
          dark: "#AA8C2C",
          glow: "rgba(212, 175, 55, 0.25)",
        },
        ink: "#F3F2F1",
        muted: "#A19E9A",
        cyber: {
          cyan: "#06B6D4",
          emerald: "#10B981",
          amber: "#F59E0B",
        }
      },
      fontFamily: {
        serifDisplay: ["Plus Jakarta Sans", "Syne", "sans-serif"],
        display: ["Plus Jakarta Sans", "Syne", "sans-serif"],
        technical: ["JetBrains Mono", "monospace"],
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(212, 175, 55, 0.25)",
        "glow-lg": "0 0 45px rgba(212, 175, 55, 0.35)",
        "glow-cyan": "0 0 25px rgba(6, 182, 212, 0.25)",
        "glow-emerald": "0 0 20px rgba(16, 185, 129, 0.3)",
        luxe: "0 20px 50px rgba(0, 0, 0, 0.6)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 1px 1px 0 rgba(255, 255, 255, 0.08) inset",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(0.98)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 15px rgba(212, 175, 55, 0.15)" },
          "50%": { boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        glow: "glow-pulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
