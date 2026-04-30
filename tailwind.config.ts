import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#132033",
        muted: "#5b6f8e",
        brand: {
          50: "#eff8ff",
          100: "#dff0ff",
          500: "#2777d8",
          600: "#165fbd",
          700: "#114d98"
        }
      },
      boxShadow: {
        glow: "0 20px 60px rgba(39, 119, 216, 0.2)",
        soft: "0 18px 55px rgba(19, 32, 51, 0.1)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
