import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette soft e premium per un centro estetico
        cream: "#FBF7F4",
        sand: "#F3EAE3",
        nude: "#E7D5C9",
        blush: "#D9A6A0",
        rosewood: "#A9706B",
        espresso: "#3E2F2B",
        mocha: "#6B5750",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(62, 47, 43, 0.18)",
        card: "0 6px 24px -10px rgba(62, 47, 43, 0.16)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
