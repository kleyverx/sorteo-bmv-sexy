/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        delight: ['Delight', 'Pacifico', 'Brush Script MT', 'Dancing Script', 'cursive'],
        delightSans: ['Delight Sans', 'Delight', 'system-ui', 'sans-serif'],
        acumin: ['"Acumin Pro"', 'Acumin', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Acumin Pro Wide"', 'Acumin', 'Impact', 'Arial Black', 'sans-serif'],
      },
      colors: {
        raffa: {
          bg: '#990033',
          dark: '#58021c',
          crimson: '#c10d48',
          vibrant: '#e51758',
          hotpink: '#ff1493',
          neonpink: '#ff2a85',
          lightpink: '#ff75a0',
          cyan: '#00d2ff',
          electric: '#0072ff',
          neonblue: '#00f0ff',
          gold: '#ffd700',
          amber: '#f59e0b',
          card: 'rgba(70, 4, 25, 0.75)',
          tile: 'rgba(255, 255, 255, 0.12)',
          tileBorder: 'rgba(255, 255, 255, 0.25)',
        }
      },
      boxShadow: {
        'neon-pink': '0 0 25px rgba(255, 42, 133, 0.65), 0 0 50px rgba(255, 42, 133, 0.3)',
        'neon-blue': '0 0 25px rgba(0, 210, 255, 0.8), 0 0 50px rgba(0, 114, 255, 0.4)',
        'neon-gold': '0 0 30px rgba(255, 215, 0, 0.9), 0 0 60px rgba(245, 158, 11, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 15px rgba(0,210,255,0.8))' },
          '50%': { transform: 'scale(1.08)', filter: 'drop-shadow(0 0 28px rgba(255,42,133,1))' },
        },
        spotlight: {
          '0%': { opacity: '0.4', transform: 'scale(0.95)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '100%': { opacity: '0.4', transform: 'scale(0.95)' },
        },
        bounceShort: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 1.2s infinite ease-in-out',
        'spotlight': 'spotlight 2s infinite ease-in-out',
        'bounce-short': 'bounceShort 1s infinite ease-in-out',
        'shimmer': 'shimmer 2.5s infinite linear',
      }
    },
  },
  plugins: [],
}

