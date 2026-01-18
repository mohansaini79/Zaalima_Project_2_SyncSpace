export default {
  darkMode: 'class',
  content: ['./index.html','./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          900: '#0b1020',
          800: '#0f152b',
          700: '#131a36'
        },
        primary: '#7c3aed',
        accent: '#22d3ee'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,58,237,.4), 0 4px 24px rgba(124,58,237,.25)',
        glass: 'inset 0 1px 0 rgba(255,255,255,.06), 0 8px 30px rgba(0,0,0,.35)'
      },
      borderRadius: {
        xl: '14px'
      }
    }
  },
  plugins: []
};
