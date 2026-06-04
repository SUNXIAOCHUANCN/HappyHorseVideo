/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#ffffff',
          secondary: '#faf9f7',
          tertiary: '#f3f1ee',
        },
        border: {
          DEFAULT: '#e8e4df',
          strong: '#d4cfc8',
        },
        text: {
          DEFAULT: '#5c564f',
          primary: '#1a1814',
          secondary: '#5c564f',
          muted: '#9a948c',
        },
        accent: {
          DEFAULT: '#cc785c',
          hover: '#b8654a',
          bg: 'rgba(204, 120, 92, 0.08)',
          border: 'rgba(204, 120, 92, 0.3)',
        },
        success: '#3d9970',
        warning: '#d4a017',
        error: '#c0392b',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(26, 24, 20, 0.04), 0 1px 2px rgba(26, 24, 20, 0.02)',
        'card-hover': '0 4px 16px rgba(26, 24, 20, 0.08), 0 2px 4px rgba(26, 24, 20, 0.04)',
        'floating': '0 12px 40px rgba(26, 24, 20, 0.12)',
        'soft': '0 2px 8px rgba(26, 24, 20, 0.06)',
      },
      borderRadius: {
        'claude': '14px',
        'claude-sm': '10px',
        'claude-lg': '18px',
      },
      transitionTimingFunction: {
        'claude': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
