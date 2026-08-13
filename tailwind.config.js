export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        canvas: '#FCFBF7',
        surface: '#FAFEFF',
        primary: {
          DEFAULT: '#BB5E3A',
          soft: '#D98A62',
          deep: '#8F421F',
        },
        accent: {
          DEFAULT: '#ECB37E',
          soft: '#F6DDC2',
        },
        ink: '#1C1C1A',
        muted: '#4A4A44',
        line: '#E2E0D5',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
        xl2: '28px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(28,28,26,0.04), 0 8px 24px -12px rgba(28,28,26,0.10)',
        lift: '0 2px 4px rgba(28,28,26,0.04), 0 24px 48px -20px rgba(28,28,26,0.18)',
        glow: '0 20px 60px -24px rgba(187,94,58,0.45)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
}
