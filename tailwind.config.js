/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sun: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        ketchup: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        soot: {
          50: '#f9f8f4',
          100: '#f1ede4',
          200: '#e2dccb',
          400: '#6b6b6b',
          700: '#262626',
          800: '#171717',
          900: '#0a0a0a',
        },
        cheese: '#fbbf24',
        lettuce: '#65a30d',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Tajawal', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'Tajawal', 'Inter', 'system-ui', 'sans-serif'],
        marker: ['"Caveat Brush"', '"Permanent Marker"', 'cursive'],
      },
      boxShadow: {
        chunky: '6px 6px 0 0 #0a0a0a',
        'chunky-sm': '3px 3px 0 0 #0a0a0a',
        'chunky-lg': '10px 10px 0 0 #0a0a0a',
        'chunky-red': '6px 6px 0 0 #dc2626',
        'chunky-yellow': '6px 6px 0 0 #facc15',
      },
      borderRadius: {
        bun: '2rem',
      },
      rotate: {
        '1deg': '1deg',
        '2deg': '2deg',
        '3deg': '3deg',
        '-1deg': '-1deg',
        '-2deg': '-2deg',
        '-3deg': '-3deg',
      },
      animation: {
        wobble: 'wobble 0.6s ease-in-out',
        bounce2: 'bounce2 2.5s ease-in-out infinite',
        spin12: 'spin 12s linear infinite',
      },
      keyframes: {
        wobble: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-3deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
        bounce2: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
