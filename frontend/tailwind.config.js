/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f0',
          100: '#f5e6cc',
          200: '#e8c99a',
          300: '#d4a968',
          400: '#c08840',
          500: '#8B5E3C',   // primary coffee brown
          600: '#6f4a2f',
          700: '#553824',
          800: '#3b2619',
          900: '#1f130c',
        },
        cream: '#F5E6CC',
        espresso: '#1a0a00',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"Lato"', 'sans-serif'],
        accent:  ['"Dancing Script"', 'cursive'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
