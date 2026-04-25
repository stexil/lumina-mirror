/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mirror: {
          black: '#030303',
          panel: 'rgba(14, 18, 19, 0.48)',
          edge: 'rgba(255, 255, 255, 0.11)',
          muted: '#8b9498',
          soft: '#c8d1d4',
          accent: '#7dd8d2',
          warm: '#e8b4a0',
        },
      },
      fontFamily: {
        display: ['Avenir Next', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
        mono: ['SFMono-Regular', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(125, 216, 210, 0.16)',
        'glow-warm': '0 0 56px rgba(232, 180, 160, 0.22)',
        panel: '0 18px 70px rgba(0, 0, 0, 0.42)',
      },
      backgroundImage: {
        'radial-fade':
          'radial-gradient(circle at 18% 14%, rgba(125, 216, 210, 0.055), transparent 28%), radial-gradient(circle at 82% 72%, rgba(255, 255, 255, 0.035), transparent 30%)',
      },
    },
  },
  plugins: [],
};
