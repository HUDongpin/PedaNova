import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#07111f",
        skybrand: "#72cff6",
        goldbrand: "#ffcc18",
        lavender: "#a78bfa"
      },
      opacity: {
        12: "0.12",
        14: "0.14"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at 20% 10%, rgba(114,207,246,0.22), transparent 32%), radial-gradient(circle at 80% 15%, rgba(167,139,250,0.18), transparent 26%), radial-gradient(circle at 50% 85%, rgba(255,204,24,0.12), transparent 34%)"
      },
      boxShadow: {
        glow: "0 0 42px rgba(114,207,246,0.28)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease both",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite alternate"
      }
    }
  },
  plugins: []
};

export default config;
