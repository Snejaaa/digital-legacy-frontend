/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Neutral foundation — deep charcoal to warm white
        ink: {
          50: '#f7f7f8',
          100: '#eeeef0',
          200: '#d8d9dc',
          300: '#b4b6bb',
          400: '#888b92',
          500: '#62656d',
          600: '#494b52',
          700: '#363841',
          800: '#25272e',
          900: '#181a20',
          950: '#0d0e13',
        },
        // Warm ivory accent
        ivory: {
          50: '#fdfcfa',
          100: '#f9f6f0',
          200: '#f1ebe1',
          300: '#e6dccd',
        },
        // Primary — soft warm gold
        gold: {
          50: '#fbf8f0',
          100: '#f5edd6',
          200: '#ebd9ad',
          300: '#dfc078',
          400: '#d4a84e',
          500: '#c8912f',
          600: '#a87324',
          700: '#855820',
          800: '#6b4820',
          900: '#5a3d20',
        },
        // Accent — muted sage for AI / success hints
        sage: {
          50: '#f3f6f3',
          100: '#e2eae3',
          200: '#c4d4c7',
          300: '#9bb8a0',
          400: '#6e9576',
          500: '#4f7858',
          600: '#3c6045',
          700: '#314e38',
          800: '#283f2e',
          900: '#213428',
        },
        // Semantic
        success: '#3b9b5a',
        warning: '#d4920a',
        error: '#d44a3f',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(0,0,0,0.08), 0 4px 16px -4px rgba(0,0,0,0.06)',
        'card': '0 4px 24px -8px rgba(0,0,0,0.12), 0 2px 8px -4px rgba(0,0,0,0.06)',
        'float': '0 12px 40px -12px rgba(0,0,0,0.2), 0 4px 16px -8px rgba(0,0,0,0.08)',
        'glow': '0 0 40px -8px rgba(200,145,47,0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-right': {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '50%': { transform: 'scale(1.05)', opacity: '0.3' },
          '100%': { transform: 'scale(0.95)', opacity: '0.7' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'fade-up': 'fade-up 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'slide-right': 'slide-right 0.4s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
