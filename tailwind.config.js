/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': 'rgb(var(--text-primary) / <alpha-value>)',
        'secondary': 'rgb(var(--text-secondary) / <alpha-value>)', 
        'muted': 'rgb(var(--text-muted) / <alpha-value>)',
        'gold': {
          400: '#F59E0B',
          500: '#D97706', 
          600: '#B45309',
          700: '#92400E',
        },
        'yellow': {
          500: '#F59E0B',
          600: '#D97706',
        },
        'orange': {
          500: '#F97316',
        },
        'indigo': {
          600: '#4F46E5',
        },
        'gray': {
          200: '#E5E7EB',
        },
      },
      fontFamily: {
        'primary-heading': ['var(--font-primary-heading)'],
        'arabic-line': ['var(--font-arabic-line)'],
        'display-accent': ['var(--font-display-accent)'],
        'rocklogo': ['var(--font-rocklogo)'],
        'body': ['var(--font-body)'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px var(--accent-gold), 0 0 10px var(--accent-gold), 0 0 15px var(--accent-gold)' },
          '100%': { boxShadow: '0 0 10px var(--accent-gold), 0 0 20px var(--accent-gold), 0 0 30px var(--accent-gold)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
