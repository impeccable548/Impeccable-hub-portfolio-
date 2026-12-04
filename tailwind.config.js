/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#fbf6ec',
          soft: '#f5ecd9',
          card: '#fffdf8',
          tint: '#fef3c7',
        },
        ink: {
          DEFAULT: '#1c1917',
          muted: '#44403c',
          faint: '#78716c',
        },
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        notebook: {
          red: '#b91c1c',
          green: '#15803d',
          blue: '#1d4ed8',
          rule: '#e7dcc8',
          margin: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        comic: ['Bangers', 'cursive'],
      },
      boxShadow: {
        notebook: '4px 4px 0px #1c1917',
        'notebook-sm': '2px 2px 0px #1c1917',
        'notebook-brown': '4px 4px 0px #78350f',
        'notebook-lg': '6px 6px 0px #1c1917',
      },
    },
  },
  plugins: [],
}