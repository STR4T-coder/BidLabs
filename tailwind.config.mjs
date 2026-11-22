/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F2A44',
          50: '#EEF2F7',
          100: '#DCE4EE',
          200: '#B9C7D9',
          300: '#8FA3BD',
          400: '#5F7A9C',
          500: '#3A567A',
          600: '#224066',
          700: '#173252',
          800: '#0F2A44',
          900: '#091A2B',
        },
        brass: {
          DEFAULT: '#C97A1A',
          50: '#FBF2E6',
          100: '#F5E3C7',
          200: '#EBC78F',
          300: '#DDA455',
          400: '#C97A1A',
          500: '#A86212',
          600: '#854C0E',
          700: '#633809',
        },
        paper: {
          DEFAULT: '#F4F1EA',
          50: '#FBFAF6',
          100: '#F4F1EA',
          200: '#EAE4D7',
          300: '#DDD4C0',
        },
        slate: {
          50: '#F6F7F9',
          100: '#ECEEF2',
          200: '#D6DAE2',
          300: '#B7BDC9',
          400: '#8A92A3',
          500: '#5B6470',
          600: '#454D59',
          700: '#323843',
          800: '#1F232B',
        },
        forest: {
          DEFAULT: '#2F6B4F',
          50: '#EAF2ED',
          500: '#2F6B4F',
          700: '#1F4A36',
        },
        rust: {
          DEFAULT: '#A63A2F',
          50: '#FBECEA',
          500: '#A63A2F',
          700: '#7A2A22',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['3.25rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-md': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,42,68,0.06), 0 4px 12px rgba(15,42,68,0.04)',
        lift: '0 2px 4px rgba(15,42,68,0.08), 0 12px 32px rgba(15,42,68,0.08)',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
};