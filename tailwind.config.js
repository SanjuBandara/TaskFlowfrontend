/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1919e6',
        'background-dark': '#0d1117',
        'navy': '#0d1117',
        'neon-blue': '#3b82f6',
        'soft-purple': '#8b5cf6',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 15px 0 rgba(59, 130, 246, 0.5)',
        'glow-purple': '0 0 15px 0 rgba(139, 92, 246, 0.5)',
      },
    },
  },
  plugins: [],
}