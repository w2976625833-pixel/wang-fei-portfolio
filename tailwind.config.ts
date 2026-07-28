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
        ink: "#080808",
        card: "#151015",
        hot: "#FF168F",
        muted: "#888888"
      },
      fontFamily: {
        display: ["Space Grotesk", "Segoe UI", "Arial", "sans-serif"],
        body: ["Inter", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 22, 143, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
