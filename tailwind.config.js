/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mothe: {
          'bg-deep':     '#2A0F08',
          'bg':          '#3D1A10',
          'card':        '#5C2A18',
          'terra':       '#C4593A',
          'terra-light': '#E87A5A',
          'gold':        '#D4943A',
          'gold-light':  '#E8B96A',
          'gold-shine':  '#F5D28E',
          'cream':       '#F5ECD7',
          'cream-light': '#FDF6EC',
        },
      },
      fontFamily: {
        playfair:  ['"Playfair Display"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        inter:     ['Inter', 'sans-serif'],
        vibes:     ['"Great Vibes"', 'cursive'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4943A 0%, #E8B96A 50%, #D4943A 100%)',
        'hero-gradient': 'radial-gradient(ellipse at center top, #5C2A18 0%, #3D1A10 40%, #2A0F08 100%)',
      },
      boxShadow: {
        'gold':   '0 0 20px rgba(212,148,58,0.4)',
        'gold-sm':'0 0 10px rgba(212,148,58,0.3)',
        'logo':   '0 4px 24px rgba(0,0,0,0.4)',
        'card':   '0 8px 32px rgba(0,0,0,0.4)',
        'modal':  '0 20px 60px rgba(0,0,0,0.6)',
      },
      animation: {
        'pulse-gold': 'pulseGold 4s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%':      { opacity: '0.6', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
