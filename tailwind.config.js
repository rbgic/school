/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4B2E5A",
        secondary: "#B8A1C9",
        accent: "#4FA3A5",
        background: "#FBF8F4",
        textmain: "#3A2E2A",
      },
      fontFamily: {
        heading: ["Merriweather", "serif"],
        body: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
}
