/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        medical: {
          50: "#effaf8",
          100: "#d7f3ee",
          200: "#b0e6dd",
          300: "#7fd1c7",
          400: "#49b5ae",
          500: "#269598",
          600: "#1d787f",
          700: "#1c6167",
          800: "#1b4e54",
          900: "#193f44"
        },
        surface: "#f7fbfc",
        ink: "#17313a"
      },
      fontFamily: {
        sans: ["'Segoe UI'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(23, 49, 58, 0.28)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        pulseRing: {
          "0%": { transform: "scale(0.96)", opacity: "0.55" },
          "70%, 100%": { transform: "scale(1.08)", opacity: "0" }
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 1.8s ease-out infinite",
        fadeUp: "fadeUp 0.45s ease-out"
      }
    }
  },
  plugins: []
};
