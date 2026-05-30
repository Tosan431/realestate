import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A1A1A",
        cream: "#FAF8F4",
        card: "#FFFFFF",
        brand: {
          DEFAULT: "#14366E",
          50: "#EEF2F9",
          100: "#D4DEEE",
          200: "#A7BCDB",
          300: "#7B9BC9",
          400: "#4E79B6",
          500: "#2E5A9A",
          600: "#14366E",
          700: "#102B58",
          800: "#0C2042",
          900: "#08152C",
        },
        accent: {
          DEFAULT: "#7A5230",
          50: "#F5EFE8",
          100: "#E7D8C5",
          200: "#CFB28C",
          300: "#B68D53",
          400: "#9A6F3D",
          500: "#7A5230",
          600: "#5F4026",
          700: "#442E1C",
          800: "#2A1C11",
          900: "#150E08",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(3rem, 9vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-2": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-3": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      animation: {
        "marquee": "marquee 40s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
