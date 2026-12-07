import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBFBF9',
        band: '#1F2D3F',
        night: '#0B1118',
        frost: '#E8ECF1',
        mist: '#97A3B3',
        hair: 'rgba(205, 215, 230, 0.13)',
        'band-muted': '#AEB8C5',
        ink: '#1C2430',
        slate: '#5A6472',
        rule: '#DCDFE3',
        bar: '#C9CED6',
        primer: '#B9C25A',
        'primer-ink': '#56601A',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '46rem',
      },
    },
  },
  plugins: [],
};

export default config;
