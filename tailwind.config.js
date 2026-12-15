/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Rubik', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: 'oklch(0.16 0.004 260 / <alpha-value>)',
        foreground: 'oklch(0.97 0 0 / <alpha-value>)',
        card: 'oklch(0.2 0.005 260 / <alpha-value>)',
        primary: {
          DEFAULT: 'oklch(0.97 0 0 / <alpha-value>)',
          foreground: 'oklch(0.16 0.004 260 / <alpha-value>)',
        },
        muted: {
          foreground: 'oklch(0.7 0.01 260 / <alpha-value>)',
        },
        signal: 'oklch(0.72 0.19 150 / <alpha-value>)',
        border: 'oklch(1 0 0 / 0.12)',
      },
      borderColor: {
        DEFAULT: 'oklch(1 0 0 / 0.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
