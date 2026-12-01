import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Lime green + charcoal theme for Yeah! IPTV, orange accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff7ed',
        brand: { DEFAULT: '#84cc16', light: '#a3e635', dark: '#4d7c0f' },
        charcoal: { DEFAULT: '#1c1917', light: '#44403c', dark: '#0c0a09' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
