export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'coffee-dark': '#3d220b',
        'coffee-brown': '#5c3a17',
        'coffee-gold': '#c6a662',
        'coffee-cream': '#f5ebdd',
        'coffee-light': '#fdf8f3'
      },
      fontFamily: {
        sans: ['Inter','system-ui','sans-serif']
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: []
}
