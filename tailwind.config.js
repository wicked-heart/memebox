/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#000000',
        surface: '#0d0d0d',
        card: {
          DEFAULT: '#141414',
          hover: '#1e1e1e',
        },
        border: '#222222',
        neon: {
          purple: '#8b5cf6',
          'purple-glow': '#a78bfa',
          orange: '#ff5e3a',
          cyan: '#00f5d4',
          amber: '#fbbf24',
          pink: '#ec4899',
          green: '#10b981',
        },
      },
      fontFamily: {
        sans: [
          '"YouTube Sans"',
          'Roboto',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
    },
  },
  plugins: [],
};

