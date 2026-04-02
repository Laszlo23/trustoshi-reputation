import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        bitcoin: "#f7931a",
        surface: "var(--surface)",
        base: {
          DEFAULT: "#0052ff",
          soft: "#93b4ff",
          muted: "rgba(0, 82, 255, 0.12)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        trustoshiAssistantRing: {
          "0%, 100%": {
            boxShadow:
              "0 0 0 1px rgba(217, 70, 239, 0.12), 0 0 10px rgba(217, 70, 239, 0.06)",
          },
          "50%": {
            boxShadow:
              "0 0 0 1px rgba(217, 70, 239, 0.32), 0 0 18px rgba(217, 70, 239, 0.18)",
          },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        trustoshiAssistantRing: "trustoshiAssistantRing 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
