/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { 500: '#00cfff', 600: '#00a8d4', 700: '#007fa0' },
        surface: {
          0: '#05050b', 50: '#08080f', 100: '#0a0a12',
          200: '#0f0f1a', 300: '#141424', 400: '#1a1a2e', 500: '#252540',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,.4)',
        glow: '0 0 20px rgba(0,207,255,.15)',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-up': 'fadeUp .3s ease forwards' },
    },
  },
  plugins: [],
};
