/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        aigenix: {
          primary: '#6E3BFF',
          secondary: '#9D7CFF',
          dark: '#050816',
          surface: '#0B1020',
          text: '#F8FAFC'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Times New Roman', 'serif']
      },
      boxShadow: {
        glow: '0 0 80px rgba(110, 59, 255, 0.35)',
        card: '0 24px 80px rgba(0, 0, 0, 0.35)'
      }
    }
  },
  plugins: []
};
