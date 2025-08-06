/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: '#FF6B6B',
        turquoise: '#4ECDC4',
        gold: '#FFD93D',
        accent: '#A78BFA',
        gradient: {
          start: '#87CEEB',
          end: '#FFB6C1'
        }
      },
      fontFamily: {
        fredoka: ['Fredoka One', 'cursive'],
        inter: ['Inter', 'sans-serif']
      },
      backgroundImage: {
        'gradient-pawtravel': 'linear-gradient(135deg, #87CEEB 0%, #FFB6C1 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
      },
      backdropBlur: {
        xs: '2px'
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-soft': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }
    },
  },
  plugins: [],
};