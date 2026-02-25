/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        cursiv: ["Sevillana", "cursive"],
        primary:["Manrope", "sans-serif"]
      },
    },
  },
  plugins: [],
}

