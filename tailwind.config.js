/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mist: '#EEF2EE', // Global page background / sticky header tint (pale sage)
        pine: {
          DEFAULT: '#1F3D32', // Primary CTA button, strong accents
          dark: '#162C24', // Hover / active / pressed state
        },
        sand: {
          DEFAULT: '#C9B79C', // Subtle eyebrow tags, delicate accents & warm sand CTA
          hover: '#D6C6AE', // Lighter hover state for warm sand CTA
        },
        taupe: {
          card: '#6B584A', // Warm muted brown/taupe card surface (pairs with dark sage)
          border: '#8C7665', // Subtle warm border for definition
        },
        linen: '#F8FAF8', // Primary text color ON TOP of the hero background image
        spruce: '#1C2622', // Dark text color for Navbar & sections below the hero
        olivegray: '#4B5752', // Secondary text on light surfaces
        eucalyptus: '#D3DDD4', // Thin border under sticky topbar
      },
      fontFamily: {
        script: ['"Warm Peanut"', '"Alex Brush"', '"Dancing Script"', 'cursive'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cta: '0 6px 20px rgba(22, 44, 36, 0.35)',
        'cta-sand': '0 8px 24px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
