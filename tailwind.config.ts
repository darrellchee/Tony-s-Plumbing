import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#f6f8fa',
        ink: '#0f1722',
        accent: '#0f766e',
        accentLight: '#d1fae5',
        neutralSoft: '#eef2f6'
      },
      boxShadow: {
        glow: '0 18px 40px -24px rgba(15, 23, 34, 0.28)',
        card: '0 8px 30px -18px rgba(15, 23, 34, 0.2)'
      },
      backgroundImage: {
        'soft-radial': 'radial-gradient(circle at 20% 20%, rgba(15, 118, 110, 0.1), transparent 42%), radial-gradient(circle at 80% 0%, rgba(14, 116, 144, 0.08), transparent 35%)'
      }
    }
  },
  plugins: []
};

export default config;
