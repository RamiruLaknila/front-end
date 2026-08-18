/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          light: '#EFF6FF',
          hover: '#1D4ED8',
        },
        surface: '#F8FAFC',
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#64748B',
        },
        border: '#E2E8F0',
        status: {
          transit: { bg: '#EFF6FF', text: '#2563EB' },
          clearance: { bg: '#FFFBEB', text: '#B45309' },
          docs: { bg: '#F5F3FF', text: '#6D28D9' },
          delivered: { bg: '#ECFDF5', text: '#047857' },
          pending: { bg: '#F1F5F9', text: '#475569' },
          action: { bg: '#FEF2F2', text: '#B91C1C' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 1px 3px 0 rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
}
