/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette, taken from the original 2014 Be More Free logo.
        ink: '#1F1C18',      // body text, dark bands
        paper: '#F5F1E8',    // page background
        sand: '#EDE6D8',     // alternate section background
        rust: {
          DEFAULT: '#B0352E', // logo wordmark red: buttons, links, accents
          dark: '#8F2A24',    // hover
        },
        ember: '#E0622E',    // logo orange: small accents on dark backgrounds only

        // Legacy scales remapped onto the brand so any leftover primary-*/accent-*
        // classes stay on-palette instead of blue/orange.
        primary: {
          50: '#FBF1EF', 100: '#F5DDD9', 200: '#EBB9B2', 300: '#DC8E84', 400: '#C9625A',
          500: '#B0352E', 600: '#B0352E', 700: '#8F2A24', 800: '#6E211C', 900: '#4D1714',
        },
        accent: {
          50: '#FDF3EE', 100: '#FBE3D6', 200: '#F5C3A9', 300: '#EE9D77', 400: '#E77C4D',
          500: '#E0622E', 600: '#C44F20', 700: '#9F3F19', 800: '#7A3013', 900: '#55210D',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '2rem',
        },
      },
    },
  },
  plugins: [],
}
