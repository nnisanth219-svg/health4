/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A5F',
          dark: '#152A45',
          light: '#2A4A73',
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#1E3A5F',
        },
        accent: {
          DEFAULT: '#D97706',
          dark: '#B45309',
          light: '#F59E0B',
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
        },
        surface: {
          DEFAULT: '#FAFBFC',
          dark: '#F1F5F9',
          alt: '#F8FAFC',
        },
        border: {
          DEFAULT: '#E2E8F0',
          dark: '#CBD5E1',
          light: '#F1F5F9',
        },
        muted: {
          DEFAULT: '#64748B',
          light: '#94A3B8',
          dark: '#475569',
        },
        charcoal: {
          DEFAULT: '#0F172A',
          soft: '#1E293B',
          light: '#334155',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': '0.625rem',
        display: 'clamp(2.25rem, 5vw, 4rem)',
        hero: 'clamp(2.75rem, 6vw, 5rem)',
      },
      letterSpacing: {
        widest2: '0.15em',
      },
      borderRadius: {
        '2.5xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.75rem',
      },
      boxShadow: {
        'credential': '0 2px 8px rgba(30, 58, 95, 0.08), 0 1px 3px rgba(0,0,0,0.04)',
        'card': '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
        'card-hover': '0 10px 40px rgba(30, 58, 95, 0.12), 0 4px 12px rgba(0,0,0,0.05)',
        'accent': '0 4px 12px rgba(217, 119, 6, 0.25)',
      },
    },
  },
  plugins: [],
};