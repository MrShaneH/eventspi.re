/** @type {import('tailwindcss').Config} */
const forms = require('@tailwindcss/forms');
const typography = require('@tailwindcss/typography');

module.exports = {
  content: [
    './src/**/*.{html,ts,scss}',
    './src/**/**/*.{html,ts,scss}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f8ff',
          100: '#e6f0ff',
          200: '#cfe0ff',
          300: '#9fc8ff',
          400: '#5da6ff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1740b4',
          800: '#12338f',
          900: '#0b225f'
        },
        accent: {
          DEFAULT: '#ff7eb6',
          500: '#ff7eb6',
          600: '#ff6aa3'
        },
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#0f1724'
        },
        success: '#16a34a',
        warning: '#f59e0b',
        danger: '#dc2626'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        sm: '0.125rem',
        DEFAULT: '0.5rem',
        lg: '0.75rem'
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
        },
      },
    },
  },
  plugins: [forms, typography],
}
