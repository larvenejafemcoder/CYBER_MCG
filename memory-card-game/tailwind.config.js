/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: '#05010A',
          purple: '#A855F7',
          violet: '#7C3AED',
          pink: '#EC4899',
          sakura: '#F472B6',
          cyan: '#22D3EE',
          soft: '#E9D5FF',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        audiowide: ['Audiowide', 'cursive'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
        'noto-jp': ['Noto Sans JP', 'sans-serif'],
        dot: ['DotGothic16', 'cursive'],
        'zen-kaku': ['Zen Kaku Gothic New', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 15px rgba(168, 85, 247, 0.5), 0 0 45px rgba(168, 85, 247, 0.2)',
        'neon-strong': '0 0 25px rgba(168, 85, 247, 0.7), 0 0 60px rgba(168, 85, 247, 0.3)',
        cyan: '0 0 15px rgba(34, 211, 238, 0.5), 0 0 45px rgba(34, 211, 238, 0.2)',
        pink: '0 0 15px rgba(236, 72, 153, 0.5), 0 0 45px rgba(236, 72, 153, 0.2)',
        sakura: '0 0 15px rgba(244, 114, 182, 0.5), 0 0 45px rgba(244, 114, 182, 0.2)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 4s linear infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'flicker': 'flicker 3s linear infinite',
        'chroma': 'chroma 0.3s ease-in-out infinite',
        'text-glitch': 'textGlitch 0.5s ease-in-out infinite',
        'static': 'static 0.1s ease-in-out infinite',
        'shockwave': 'shockwave 0.8s ease-out forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 15px rgba(168, 85, 247, 0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 30px rgba(168, 85, 247, 0.7)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        gridMove: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(50px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
          '92%': { opacity: '1' },
          '94%': { opacity: '0.3' },
          '96%': { opacity: '0.7' },
          '98%': { opacity: '0.2' },
        },
      },
    },
  },
  plugins: [],
}
