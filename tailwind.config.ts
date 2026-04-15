import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1b46c2',
        'brand-orange': '#d4a017',
        'brand-gold': '#d4a017',
      },
      fontFamily: {
        display: ['system-ui', 'sans-serif'],
      },
    },
  },
};

export default config;
