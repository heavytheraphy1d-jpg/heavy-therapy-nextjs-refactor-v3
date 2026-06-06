import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { heavy: { black: '#050505', white: '#f6f2ea', silver: '#a7a7a7', blue: '#2f8bff' } },
      fontFamily: { sans: ['Inter', 'sans-serif'], serif: ['var(--font-display)', 'serif'] },
      boxShadow: { editorial: '0 40px 120px rgba(0,0,0,.65)' }
    }
  },
  plugins: []
};
export default config;
