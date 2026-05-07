import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-syne)", "Syne", "system-ui", "sans-serif"],
        body:    ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        ink:             "#0A0A0A",
        "ink-secondary": "#6B7280",
        surface:         "#FFFFFF",
        "bg-base":       "#F9F9F9",
        "bg-alt":        "#F0F0F0",
        "electric-blue": "#2563EB",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;