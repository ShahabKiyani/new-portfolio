import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        paper: "var(--paper)",
        line: "var(--line)",
        moss: "var(--moss)",
        tide: "var(--tide)",
        ember: "var(--ember)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      boxShadow: {
        soft: "0 18px 60px rgba(20, 28, 25, 0.09)",
        edge: "0 1px 0 rgba(20, 28, 25, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
