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
        vibeBg: '#0B1120',
        vibeBgSecondary: '#111827',
        vibeAccent: '#6366F1',
        vibePurple: '#8B5CF6',
        vibeCyan: '#22D3EE',
        vibePink: '#EC4899',
        vibeEmerald: '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.6))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.9))' },
        }
      }
    },
  },
  plugins: [],
}
