/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
    "./assets/css/**/*.css"
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'display': ['"Space Grotesk"', 'Inter', 'sans-serif']
      },
      colors: {
        // Fonds sombres du site public
        'ink': {
          950: '#07070B',
          900: '#0D0D14',
          850: '#12121B',
          800: '#181823',
          700: '#222230',
        },
        // Couleurs du logo (dégradé bleu → violet), utilisées en accent uniquement
        'brand': {
          blue: '#004AAD',
          'blue-light': '#5B8CFF',
          violet: '#CB6CE6',
          'violet-light': '#DDA4F2',
        },
        // Palette conservée pour l'admin
        'primary': {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        }
      }
    },
  },
  plugins: [],
  safelist: [
    'bg-black',
    'bg-white',
    'bg-opacity-20',
    'bg-opacity-30',
    'bg-opacity-40',
    'bg-opacity-50',
    'bg-opacity-90'
  ]
}
