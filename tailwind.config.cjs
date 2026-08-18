/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm near-black canvas (never pure #000)
        void: "#0A0806",
        charcoal: "#100D0A",
        surface: {
          DEFAULT: "#161209",
          light: "#1F1A11",
          border: "rgba(230, 220, 200, 0.12)",
        },
        // Single accent: refined premium gold
        gold: {
          DEFAULT: "#C7A44A",
          light: "#E7D3A1",
          dark: "#8A6E2C",
          glow: "rgba(199, 164, 74, 0.22)",
        },
        // Warm ivory for headings, warm off-white body, warm gray for muted
        bone: "#EDE6D6",
        ink: "#D9D2C4",
        muted: "#8E8676",
        // Legacy keys remapped to warm neutrals so the whole site stays
        // monochrome + gold even where old class names remain.
        cyber: {
          cyan: "#B9AC8E",
          emerald: "#CBBE97",
          amber: "#C7A44A",
        },
      },
      fontFamily: {
        // Editorial luxury Didone display (Sienna-Hart register)
        serifDisplay: ["'Bodoni Moda'", "Georgia", "serif"],
        display: ["'Bodoni Moda'", "Georgia", "serif"],
        // Technical voice for labels + body (systems-engineer identity)
        technical: ["'JetBrains Mono'", "monospace"],
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(199, 164, 74, 0.18)",
        "glow-lg": "0 0 50px rgba(199, 164, 74, 0.26)",
        "glow-cyan": "0 0 30px rgba(199, 164, 74, 0.14)",
        "glow-emerald": "0 0 24px rgba(199, 164, 74, 0.16)",
        luxe: "0 30px 70px rgba(0, 0, 0, 0.55)",
        card: "0 16px 40px -18px rgba(0, 0, 0, 0.6)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "reveal-line": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        "reveal-line": "reveal-line 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
