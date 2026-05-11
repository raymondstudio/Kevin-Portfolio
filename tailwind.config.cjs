/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0A0A0A",
        gold: "#D4AF37",
        ink: "#E5E2E1",
        muted: "#B1A78D"
      },
      fontFamily: {
        serifDisplay: ["Noto Serif", "serif"],
        technical: ["Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 16px rgba(212, 175, 55, 0.35)"
      }
    }
  },
  plugins: []
};
