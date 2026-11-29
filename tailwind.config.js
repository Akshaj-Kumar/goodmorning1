/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Space Mono"', '"Courier New"', 'monospace'],
        hand: ['"Caveat"', '"Patrick Hand"', 'cursive'],
        cute: ['"Quicksand"', '"Nunito"', 'sans-serif'],
        serifcute: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
