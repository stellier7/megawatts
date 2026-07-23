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
        'hero': ['42px', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'hero-lg': ['80px', { lineHeight: '1.0', letterSpacing: '-0.04em', fontWeight: '700' }],
        'section': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'section-lg': ['56px', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '600' }],
        'subsection': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'subsection-lg': ['32px', { lineHeight: '1.25', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.7' }],
        'body-lg-xl': ['21px', { lineHeight: '1.7' }],
        'eyebrow': ['11px', { lineHeight: '1.4', letterSpacing: '0.15em', fontWeight: '600' }],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'premium': '0 4px 24px -2px rgba(0, 0, 0, 0.12), 0 2px 8px -1px rgba(0, 0, 0, 0.08)',
        'premium-lg': '0 12px 48px -4px rgba(0, 0, 0, 0.18), 0 4px 16px -2px rgba(0, 0, 0, 0.12)',
        'glow-orange': '0 8px 32px -4px rgba(255, 90, 31, 0.3), 0 0 0 1px rgba(255, 90, 31, 0.1)',
        'glow-orange-lg': '0 20px 60px -8px rgba(255, 90, 31, 0.4), 0 0 0 1px rgba(255, 90, 31, 0.15)',
        'inner-glow': 'inset 0 2px 8px 0 rgba(255, 90, 31, 0.08)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { 
            opacity: '0',
            transform: 'translateY(24px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { 
            opacity: '0',
            transform: 'scale(0.95)'
          },
          '100%': { 
            opacity: '1',
            transform: 'scale(1)'
          },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '0.3' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'scale-in': 'scale-in 0.5s ease-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
export default config
