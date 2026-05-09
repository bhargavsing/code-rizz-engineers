export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        orangebrand: '#ff7a00',
        'dark-panel': '#090b11',
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 122, 0, 0.22)',
      },
    },
  },
  plugins: [],
};
