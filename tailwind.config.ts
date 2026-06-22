import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5B5BD6',
          dark: '#4341B5',
          light: '#EEEEFB',
        },
        accent: {
          DEFAULT: '#16B364',
          dark: '#0E9255',
          light: '#E6F7EE',
        },
        ink: '#0F172A',
        body: '#334155',
        muted: '#64748B',
        surface: '#F8FAFC',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
        prose: '720px',
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.06), 0 4px 16px rgba(15,23,42,.06)',
      },
    },
  },
  plugins: [],
};

export default config;
