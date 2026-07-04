/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050b0a',
        panel: '#0b1512',
        panel2: '#0e1e19',
        neon: '#22ffb0',
        neonBlue: '#22c9ff',
        border: '#163a30'
      },
      boxShadow: {
        glow: '0 0 20px rgba(34,255,176,0.35)',
        glowBlue: '0 0 20px rgba(34,201,255,0.3)'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
};
