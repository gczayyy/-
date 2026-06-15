import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand design tokens (see README §Brand System)
        brand: {
          deep: '#0E5C6B', // 深海蓝 — primary, trust
          50: '#E8F2F4',
          100: '#C7E0E4',
          200: '#9CC8CF',
          300: '#6FAFB9',
          400: '#3F8793',
          500: '#0E5C6B',
          600: '#0B4A57',
          700: '#083A45',
          800: '#062A33',
          900: '#041B21',
        },
        amber: {
          warm: '#E89B3C', // 暖琥珀 — accent, warmth
          50: '#FDF3E3',
          100: '#FAE2BC',
          200: '#F4C684',
          300: '#EFAF53',
          400: '#E89B3C',
          500: '#CE8326',
          600: '#A5651B',
        },
        clay: {
          red: '#C8553D', // 砖红 — CTA, strength
          50: '#FAEAE5',
          100: '#F2CABE',
          200: '#E29A86',
          300: '#D2735B',
          400: '#C8553D',
          500: '#A8412E',
          600: '#823022',
        },
        cream: '#FAF7F2', // 暖白 — background
        ink: '#2A2A2A', // 炭灰 — body text
      },
      fontFamily: {
        sans: [
          'Noto Sans',
          'Noto Sans SC',
          'Noto Sans TC',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #083A45 0%, #0E5C6B 45%, #3F8793 100%)',
        'wave-pattern':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='20' viewBox='0 0 60 20'%3E%3Cpath d='M0 10 Q15 0 30 10 T60 10' stroke='%23FFFFFF' stroke-opacity='0.08' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\")",
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(14, 92, 107, 0.08)',
        card: '0 4px 20px rgba(42, 42, 42, 0.06)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
