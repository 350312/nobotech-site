/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F19",
        paper: "#F6F7FB",
        slate: "#5B6478",
        line: "#E4E7F0",
        brand: {
          blue: "#4C6FFF",
          purple: "#8B3FF0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #4C6FFF 0%, #8B3FF0 100%)",
      },
    },
  },
  plugins: [],
};
