import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0E1512",
          soft: "#18231D",
        },
        matcha: {
          DEFAULT: "#8DB33A",
          deep: "#1F3A2B",
        },
        deepMatcha: {
          DEFAULT: "#1F3A2B",
          pure: "#1F3A2B",
        },
        gold: "#C8963E",
        vermilion: "#C8452C",
        cream: "#F6F1E7",
        linen: "#E9E0CE",
        muted: {
          light: "#5B6358",
          dark: "#A9B3A4",
        },
        line: {
          light: "#DDD3BF",
          dark: "rgba(246, 241, 231, 0.14)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        kanji: ["var(--font-kanji)", "serif"],
        script: ["var(--font-script)", "cursive"],
        numbers: ["var(--font-numbers)", "serif"],
      },
      letterSpacing: {
        widest: "0.28em",
        eyebrow: "0.22em",
      },
      boxShadow: {
        book: "0 25px 50px -12px rgba(14, 21, 18, 0.4), 0 0 0 1px rgba(233, 224, 206, 0.2)",
        gutter: "inset 18px 0 25px -15px rgba(14, 21, 18, 0.18), inset -18px 0 25px -15px rgba(14, 21, 18, 0.18)",
        softLinen: "0 10px 30px -10px rgba(14, 21, 18, 0.08)",
        float: "0 20px 40px -15px rgba(14, 21, 18, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
