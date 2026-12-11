/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8E9',
        burgundy: '#851525',
        maroon: '#68101C',
        gold: '#D4AF37',
        beige: '#F3E8D2',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serifLabel: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 50px -15px rgba(104, 16, 28, 0.14)',
        goldGlow: '0 0 36px rgba(212, 175, 55, 0.28), 0 18px 40px -12px rgba(104, 16, 28, 0.22)',
      },
    },
  },
  plugins: [],
};
