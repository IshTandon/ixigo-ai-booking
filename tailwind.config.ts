import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ixigo: {
          orange: '#F77728',
          dark: '#1A1A1A',
          gray: '#6B7280',
          bg: '#FFFBF7',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(26, 26, 26, 0.08)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scan: {
          '0%, 100%': { top: '10%' },
          '50%': { top: '85%' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite',
        scan: 'scan 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
