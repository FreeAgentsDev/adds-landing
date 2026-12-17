/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3fc6e8',
        kali: '#367bf0',
        'background-light': '#f6f8f8',
        'background-dark': '#080b12',
        electric: { blue: '#3b82f6' },
        neon: {
          blue: '#367bf0',
          cyan: '#3fc6e8',
          purple: '#367bf0',
          violet: '#367bf0',
          pink: '#3fc6e8',
          magenta: '#367bf0',
        },
        indigo: {
          deep: '#0e141f',
          dark: '#121a27',
        },
        space: {
          dark: '#0a0a1a',
          deeper: '#050510',
          mid: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        display: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'neon': '0 0 0 1px rgba(54, 123, 240, 0.25)',
        'neon-strong': '0 0 0 4px rgba(54, 123, 240, 0.18)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.2)',
      },
      borderRadius: {
        lg: '6px',
        xl: '6px',
        '2xl': '8px',
        '3xl': '10px',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
