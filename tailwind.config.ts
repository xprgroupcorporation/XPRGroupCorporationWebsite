import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050407",
        panel: "#0b0910",
        plate: "#0f0c16",
        line: "#241d33",
        bone: "#f4f0fa",
        mute: "#9a95a8",
        gold: "#d4af5a",
        "gold-hi": "#f0d58a",
        violet: "#a85cff",
        lilac: "#d8bfff",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-body)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.72" },
          "50%": { opacity: "1" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin 160s linear infinite",
        "spin-rev": "spin 200s linear infinite reverse",
        breathe: "breathe 3.4s ease-in-out infinite",
        blink: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
