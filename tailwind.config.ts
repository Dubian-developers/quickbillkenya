import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          900: "#0E1A33",
          800: "#1B2A48",
          700: "#34445F",
          500: "#5E6E88",
          400: "#8794AB",
          300: "#B3BCCB",
        },
        brand: {
          50: "#EEF4FF",
          100: "#DDE9FF",
          200: "#BBD3FF",
          500: "#2F6BEA",
          600: "#1F5BD8",
          700: "#1848B0",
        },
        line: "#E4E8EF",
        surface: "#F6F8FB",
      },
      boxShadow: {
        card: "0 1px 2px rgba(14, 26, 51, 0.04), 0 1px 3px rgba(14, 26, 51, 0.04)",
        pop: "0 8px 24px rgba(14, 26, 51, 0.10), 0 2px 6px rgba(14, 26, 51, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
