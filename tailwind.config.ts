import type { Config } from 'tailwindcss'

/**
 * Palette anchored to the architecture doc's figure colours:
 *   problem #B5432F · requirement #C9822B · org/blue #2E6E8E · tech/green #3E7C4F
 * plus a `brand` scale (from the org blue) and token accent colours.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          50: '#eef6fa',
          100: '#d6e9f1',
          200: '#aed3e3',
          300: '#7fb6cf',
          400: '#4f95b5',
          500: '#2e6e8e', // org blue — primary
          600: '#275d78',
          700: '#224e63',
          800: '#1f4151',
          900: '#1c3745',
          950: '#11242e',
        },
        problem: { DEFAULT: '#B5432F', soft: '#F4E1DC' },
        requirement: { DEFAULT: '#C9822B', soft: '#F6E9D5' },
        org: { DEFAULT: '#2E6E8E', soft: '#E1EDF3' },
        tech: { DEFAULT: '#3E7C4F', soft: '#E3EFE6' },
        // token accents
        repc: '#3E7C4F',
        repr: '#0E9384',
        gov: '#6941C6',
        pcc: '#C9822B',
        pay: '#2E6E8E',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(16 36 46 / 0.04), 0 1px 3px 0 rgb(16 36 46 / 0.06)',
        pop: '0 10px 30px -12px rgb(16 36 46 / 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-up': 'fade-up 0.35s ease-out both' },
    },
  },
  plugins: [],
} satisfies Config
