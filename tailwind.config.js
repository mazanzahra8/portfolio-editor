/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        'persian': ['IranYekanWeb', 'tahoma']
      },
      colors: {
        transparent: 'transparent',
        white: '#ffffff',
        black: '#000000',
        primary: {
          DEFAULT: '#f222aa',
          50: '#fee9f7',
          100: '#fbbae5',
          200: '#f999d8',
          300: '#f66bc6',
          400: '#f54ebb',
          500: '#f222aa',
          600: '#dc1f9b',
          700: '#ac1879',
          800: '#85135e',
          900: '#660e47',
        },
        secondary: {
          DEFAULT: '#1e2d96',
          50: '#e9eaf5',
          100: '#b9bede',
          200: '#989ecf',
          300: '#6872b9',
          400: '#4b57ab',
          500: '#1e2d96',
          600: '#1b2989',
          700: '#15206b',
          800: '#111953',
          900: '#0d133f',
      },
        'bg-body':'#010114',
        'mainBox':'#0D0D1F',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}

