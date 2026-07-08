import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F4EF",
        ink: {
          DEFAULT: "#0F1420",
          panel: "#131826",
          line: "#232A3D",
        },
        slate: {
          soft: "#5C6470",
        },
        signal: {
          pass: "#34B27B",
          warn: "#E3A83B",
          fail: "#E15B4F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        scanlines:
          "repeating-linear-gradient(180deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        sweep: "sweep 2.2s ease-in-out infinite",
        rise: "rise 0.35s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
