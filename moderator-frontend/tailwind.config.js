/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        weburea: {
          orange: '#FF8A00',
          yellow: '#FFB800',
          dark: '#1A1A1A',
        }
      },
      backgroundImage: {
        'grid-pattern': `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0.5H100M0 25.5H100M0 50.5H100M0 75.5H100M0.5 0V100M25.5 0V100M50.5 0V100M75.5 0V100' stroke='white' stroke-opacity='0.1'/%3E%3C/svg%3E")`,
      }
    },
  },
  plugins: [],
}
