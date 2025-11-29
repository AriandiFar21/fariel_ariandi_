/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#667EEA',
        'secondary-purple': '#8B5CF6',
        'accent-light-blue': '#4299E1',
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}