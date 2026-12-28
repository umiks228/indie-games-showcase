/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // mobile-first: базовые размеры под 360px, дальше растём через sm/md/lg/xl
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        paper: '#F4EFE3',
        ink: '#141414',
        acid: '#D9FF43',
        tangerine: '#FF5B2E',
        cobalt: '#2B46F0',
        lilac: '#C9B8FF',
        muted: '#5D584E',
        line: '#141414',
      },
      fontFamily: {
        display: ['Unbounded', 'Golos Text', 'system-ui', 'sans-serif'],
        sans: ['"Golos Text"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      fontSize: {
        // адаптивная типографика: clamp() + rem
        'fluid-hero': ['clamp(2.1rem, 6.2vw + 0.6rem, 5.5rem)', { lineHeight: '0.96', letterSpacing: '-0.03em' }],
        'fluid-h2': ['clamp(1.65rem, 2.6vw + 0.7rem, 3.1rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'fluid-h3': ['clamp(1.15rem, 0.9vw + 0.85rem, 1.6rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'fluid-lead': ['clamp(1rem, 0.55vw + 0.86rem, 1.3rem)', { lineHeight: '1.5' }],
      },
      maxWidth: {
        shell: '1320px',
      },
      boxShadow: {
        sticker: '4px 4px 0 0 #141414',
        'sticker-lg': '7px 7px 0 0 #141414',
        'sticker-acid': '5px 5px 0 0 #D9FF43',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'pop-in': 'pop-in 220ms ease-out both',
      },
    },
  },
  plugins: [],
};
