import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        figtree: ["var(--font-figtree)", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#0099ff",
          purple: "#7b5cfa",
          "purple-light": "#c9c3ff",
          dark: "#101011",
          gray: "#6062666",
          "gray-light": "#e8e8ed",
        },
      },
    },
  },
  plugins: [],
};
export default config;
