/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  // 🔹 Enable dark mode (use `class` strategy so you can toggle it)
  darkMode: "class",

  theme: {
    extend: {
      // 🔹 Responsive container
      container: {
        center: true,
        padding: "1rem",
        screens: {
          lg: "1124px",
          xl: "1280px",
          "2xl": "1536px",
        },
      },

      // 🔹 Custom brand colors
      colors: {
        primary: "#1E40AF",   // Blue
        secondary: "#9333EA", // Purple
      },

      // 🔹 Custom font
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },

  // 🔹 Extra Tailwind plugins
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
  ],
};
