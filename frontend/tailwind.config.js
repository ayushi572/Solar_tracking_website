/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        solar: {
          50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac',
          400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d',
          800: '#166534', 900: '#14532d', 950: '#052e16',
        },
        dark: { 900: '#0a0f0d', 800: '#0f1a14', 700: '#162110' },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-20px)' } },
      },
      backgroundImage: {
        'solar-gradient': 'linear-gradient(135deg, #052e16 0%, #166534 50%, #15803d 100%)',
        'hero-pattern':   'radial-gradient(ellipse at top, #166534 0%, #052e16 70%)',
        'glow-green':     'radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'solar':    '0 0 40px rgba(34,197,94,0.2)',
        'solar-lg': '0 0 80px rgba(34,197,94,0.3)',
        'glow':     '0 0 20px rgba(34,197,94,0.5)',
      },
    },
  },
  plugins: [],
}
