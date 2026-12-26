/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        hand: ['"Caveat"', '"Segoe Print"', 'cursive'],
      },
      colors: {
        realm: {
          bg: 'rgb(var(--realm-bg-rgb) / <alpha-value>)',
          surface: 'rgb(var(--realm-surface-rgb) / <alpha-value>)',
          surface2: 'rgb(var(--realm-surface-2-rgb) / <alpha-value>)',
          text: 'rgb(var(--realm-text-rgb) / <alpha-value>)',
          muted: 'rgb(var(--realm-muted-rgb) / <alpha-value>)',
          accent: 'rgb(var(--realm-accent-rgb) / <alpha-value>)',
          accent2: 'rgb(var(--realm-accent-2-rgb) / <alpha-value>)',
          border: 'var(--realm-border)',
        },
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        18: '0.18',
        22: '0.22',
      },
      animation: {
        'spin-slow': 'spin 9s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.04)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
