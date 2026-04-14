/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Amiri", "serif"],
        uthmani: ["Scheherazade New", "serif"],
      },
      colors: {
        brand: {
          navy: "#0A2540",
          lime: "#D0FF00",
          purple: "#7931B4",
          "purple-light": "#9B4FD8",
          "purple-dark": "#5A1F8A",
          "purple-muted": "#EDE4F7",
          "purple-logo": "#472170",
          gray: "#425466",
          light: "#F6F9FC",
          // Richer section-level backgrounds
          ink: "#160A2C",           // very deep purple-black for dark sections
          teal: "#0B3D5E",         // deep teal-blue complement
          "teal-light": "#1A6E8A", // lighter teal for accents
          lavender: "#F0EAFA",     // soft lavender for tinted light sections
          sage: "#E8F4F0",         // cool green-teal tint
        },
      },
      backgroundImage: {
        // Subtle repeating dot pattern for textured light sections
        "dot-pattern": "radial-gradient(circle, #7931B420 1px, transparent 1px)",
        // Subtle diagonal line pattern
        "line-pattern": "repeating-linear-gradient(45deg, transparent, transparent 10px, #7931B408 10px, #7931B408 11px)",
        // Grid pattern
        "grid-pattern": "linear-gradient(#7931B410 1px, transparent 1px), linear-gradient(90deg, #7931B410 1px, transparent 1px)",
      },
      backgroundSize: {
        "dot-sm": "24px 24px",
        "grid-sm": "32px 32px",
      },
      animation: {
        "slide-in": "slideIn 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.3s ease-out forwards",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
