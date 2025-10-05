/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a', // A dark slate blue
        'sidebar-bg': '#1e293b', // A slightly lighter slate
        'card-bg': '#1e293b',
        'border-color': 'rgba(255, 255, 255, 0.1)',
        'text-primary': '#e2e8f0', // Light slate gray for primary text
        'text-secondary': '#94a3b8', // Muted slate gray for secondary text
        'accent-green': '#34d399',
        'accent-green-light': 'rgba(52, 211, 153, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

