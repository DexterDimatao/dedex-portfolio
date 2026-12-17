/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-ink)',
        'ink-body': 'var(--color-body)',
        'ink-muted': 'var(--color-muted)',
        'ink-border': 'var(--color-border)',
        accent: {
          50: '#F3D3FF',
          200: '#E5A0FF',
          500: '#CC47FE',
          700: '#842AA6',
          900: '#48175B',
          DEFAULT: '#CC47FE',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
