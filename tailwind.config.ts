import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'mw-orange': '#FF5A1F',
        'mw-ember': '#C4390B',
        'mw-charcoal': '#16151A',
        'mw-black': '#0A0A0C',
        'mw-white': '#FAFAF8',
        'mw-stone': '#C9C6BE',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Mobile-first sizes with desktop overrides via responsive utilities
        'hero': ['42px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'hero-lg': ['72px', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }],
        'section': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'section-lg': ['48px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        'subsection': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'subsection-lg': ['32px', { lineHeight: '1.25', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6' }],
        'body-lg-xl': ['20px', { lineHeight: '1.6' }],
        'eyebrow': ['12px', { lineHeight: '1.4', letterSpacing: '0.05em', fontWeight: '600' }],
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '0.25' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 1.5s ease-in-out',
      },
    },
  },
  plugins: [],
}
export default config
