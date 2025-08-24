/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './App.tsx',
    './main.tsx',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        DEFAULT: 'var(--radius)',
      },
      transitionTimingFunction: {
        DEFAULT: 'var(--transition)',
      },
      colors: {
        primary: {
          DEFAULT: '#2563eb',
          dark: '#60a5fa',
        },
        surface: {
          DEFAULT: '#fff',
          dark: '#23232b',
        },
        bg: {
          DEFAULT: '#f8fafc',
          dark: '#18181b',
        },
        border: {
          DEFAULT: '#e5e7eb',
          dark: '#2a2a32',
        },
        accent: '#f59e42',
      },
      boxShadow: {
        card: '0 2px 8px 0 rgba(30,41,59,0.08)',
        cardDark: '0 2px 8px 0 rgba(0,0,0,0.32)',
      },
    },
  },
  plugins: [],
}

