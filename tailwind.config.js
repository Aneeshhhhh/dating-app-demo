/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wine-dark': '#1a0a0f',
        'wine-darker': '#0f0508',
        'maroon': '#2d0f1a',
        'maroon-light': '#3d1825',
        'purple-muted': '#2a1a2e',
        'purple-card': '#3a253f',
        'pink-accent': '#c94d6a',
        'pink-accent-dark': '#a83d56',
        'text-muted': '#a8a0a5',
        'text-subtle': '#6b6368',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-heart': 'pulse-heart 3s ease-in-out infinite',
        'merge-hearts': 'merge-hearts 3s ease-in-out',
        'merge-hearts-right': 'merge-hearts-right 3s ease-in-out',
        'fade-in': 'fade-in 0.8s ease-out',
        'fade-in-slow': 'fade-in 1.2s ease-out',
        'subtle-glow': 'subtle-glow 3s ease-in-out infinite',
        'card-breathe': 'card-breathe 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-15px) translateX(5px)' },
        },
        'card-breathe': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        'pulse-heart': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.4' },
          '50%': { transform: 'scale(1.05)', opacity: '0.6' },
        },
        'merge-hearts': {
          '0%': { transform: 'translateX(0) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translateX(-20px) scale(1.1)', opacity: '0.8' },
          '100%': { transform: 'translateX(-40px) scale(1)', opacity: '0.6' },
        },
        'merge-hearts-right': {
          '0%': { transform: 'translateX(0) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translateX(20px) scale(1.1)', opacity: '0.8' },
          '100%': { transform: 'translateX(40px) scale(1)', opacity: '0.6' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'subtle-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(201, 77, 106, 0.15)' },
          '50%': { boxShadow: '0 0 12px rgba(201, 77, 106, 0.25)' },
        },
      },
    },
  },
  plugins: [],
}

