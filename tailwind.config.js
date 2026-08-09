/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand — deep ocean blue
        brand: {
          50: '#eef5ff',
          100: '#d9e8ff',
          200: '#bcd7ff',
          300: '#8ebdff',
          400: '#5996ff',
          500: '#2f6fff',
          600: '#1a4fe6',
          700: '#163fbf',
          800: '#16389a',
          900: '#17357a',
          950: '#0f2150',
        },
        // Accent — teal
        accent: {
          50: '#effefb',
          100: '#c8fef2',
          200: '#92fde8',
          300: '#52f5d8',
          400: '#1de5c4',
          500: '#0ac9a8',
          600: '#07a288',
          700: '#087f6f',
          800: '#0c6559',
          900: '#0c524a',
          950: '#023029',
        },
        // Warm highlight — amber for CTAs/badges
        highlight: {
          50: '#fffbeb',
          100: '#fff3c7',
          200: '#ffe589',
          300: '#ffc94f',
          400: '#ffb22e',
          500: '#f99007',
          600: '#dd6c02',
          700: '#b74d06',
          800: '#94390c',
          900: '#7a2f0d',
          950: '#461703',
        },
        // Neutral warm gray scale
        ink: {
          50: '#f8f9fb',
          100: '#eef0f4',
          200: '#dde1e9',
          300: '#c2c8d4',
          400: '#9da4b6',
          500: '#7b8298',
          600: '#5f6680',
          700: '#4d536a',
          800: '#3f4357',
          900: '#2f3343',
          950: '#1c1f2e',
        },
        // Semantic
        success: {
          50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7',
          400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857',
          800: '#065f46', 900: '#064e3b', 950: '#022c22',
        },
        warning: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
          400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309',
          800: '#92400e', 900: '#78350f', 950: '#451a03',
        },
        error: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5',
          400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c',
          800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0,0,0,0.04), 0 1px 2px -1px rgba(0,0,0,0.04)',
        'card': '0 4px 24px -8px rgba(15,33,80,0.12), 0 2px 8px -4px rgba(15,33,80,0.06)',
        'card-hover': '0 12px 40px -12px rgba(15,33,80,0.20), 0 4px 12px -6px rgba(15,33,80,0.10)',
        'pop': '0 20px 60px -16px rgba(15,33,80,0.28), 0 8px 20px -8px rgba(15,33,80,0.14)',
        'glow': '0 0 0 4px rgba(47,111,255,0.12)',
        'inner-soft': 'inset 0 1px 2px 0 rgba(0,0,0,0.04)',
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 0h1v40H0zM0 0h40v1H0z' fill='%23ffffff' fill-opacity='0.03'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.25s ease-out',
        'scale-in': 'scale-in 0.18s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
