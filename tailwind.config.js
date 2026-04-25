/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        vt: ['"VT323"', 'monospace'],
      },
      colors: {
        cyber: {
          black: '#000000',
          cyan: '#00FFFF',
          blue: '#0080FF',
          'cyan-dim': '#00CCCC',
          'blue-dim': '#0055AA',
          'cyan-glow': 'rgba(0,255,255,0.15)',
          'card-bg': '#0a0a0a',
          'border': '#1a1a1a',
        },
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(0,255,255,0.3), 0 0 60px rgba(0,255,255,0.1)',
        'cyan-sm': '0 0 8px rgba(0,255,255,0.4)',
        'pixel': '4px 4px 0px #00FFFF',
        'pixel-blue': '4px 4px 0px #0080FF',
      },
      keyframes: {
        'pixel-fade-in': {
          '0%': { opacity: '0', filter: 'blur(8px)', transform: 'scale(0.95)' },
          '100%': { opacity: '1', filter: 'blur(0px)', transform: 'scale(1)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'pixel-fade-in': 'pixel-fade-in 0.8s ease-out forwards',
        'scan-line': 'scan-line 4s linear infinite',
        blink: 'blink 1s step-end infinite',
        'float': 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
