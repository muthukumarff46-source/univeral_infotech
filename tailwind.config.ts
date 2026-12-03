import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1F5C",
          deep: "#050E2E",
          light: "#122E7A",
        },
        royal: {
          DEFAULT: "#0B4FD8",
          hover: "#0942B8",
        },
        sky: {
          DEFAULT: "#00A8FF",
          soft: "#66CCFF",
        },
        tint: {
          DEFAULT: "#EAF4FF",
          soft: "#F4F9FF",
        },
        ink: "#0B1B3F",
        muted: "#5B6B8C",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 35px -5px rgba(0, 168, 255, 0.35)",
        "glow-sm": "0 4px 18px -2px rgba(11, 79, 216, 0.3)",
        card: "0 10px 30px -10px rgba(10, 31, 92, 0.1)",
        "card-hover": "0 20px 45px -12px rgba(11, 79, 216, 0.22)",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0A1F5C 0%, #050E2E 100%)",
        "blue-gradient": "linear-gradient(135deg, #0B4FD8 0%, #00A8FF 100%)",
        "blue-gradient-hover":
          "linear-gradient(135deg, #0942B8 0%, #0095E6 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
