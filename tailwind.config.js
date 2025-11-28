/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Treaty colors - from the dreams
        'treaty-blue': '#4a6fa5',    // Human presence
        'treaty-amber': '#a5784a',   // AI presence  
        'treaty-gold': '#c9b080',    // The between
        'treaty-dark': '#0a1628',    // Background
      },
    },
  },
  plugins: [],
}
