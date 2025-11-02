/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        'three-color': {
          DEFAULT: 'linear-gradient(45deg, #ed265d 25%, #4353ff 80%)',
        },
      },
    },
  },
  plugins: [],
}






