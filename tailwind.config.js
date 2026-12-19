/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0d1117',
        surface: '#13161f',
        card: '#13161f',
        elevated: '#161b22',
        subtle: '#262b36',
        'border-subtle': '#262b36',
        accent: {
          DEFAULT: '#a855f7',
          primary: '#a855f7',
          secondary: '#c084fc',
          light: '#c084fc',
        },
        banner: {
          start: '#1a1025',
          end: '#2d1b4e',
        },
        primary: '#f0f6fc',
        'text-primary': '#f0f6fc',
        muted: '#8b949e',
        'text-muted': '#8b949e',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
