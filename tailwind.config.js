/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Segoe UI"', 'Roboto', '"Noto Sans"', 'Ubuntu', 'Cantarell', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#5C3A1E',
          hover: '#7A4E2D',
          light: '#F5F0EB',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#6B6B6B',
        },
        border: '#E0D8D0',
        status: {
          success: '#2D7A3A',
          warning: '#B8860B',
          danger: '#C0392B',
          info: '#1A6B9A',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
