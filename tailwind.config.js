/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: { 950: "#04040b", 900: "#08081a", 800: "#0d0d24" },
        cyan: { electric: "#00f0ff", glow: "#00d4e6", dim: "#008fa0" },
        magenta: { hot: "#ff2d7b", glow: "#ff5c9a" },
        slate: { mist: "#b8c6e3", ghost: "#7382a5" },
      },
      fontFamily: {
        display: ["var(--font-satoshi)", "system-ui", "sans-serif"],
        body: ["var(--font-general)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};
