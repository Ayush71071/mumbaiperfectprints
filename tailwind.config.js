/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        purple: {
          brand: '#6C4EE3',
          dark: '#573BC4',
          light: '#8B72EA',
        },
        orange: {
          brand: '#F97316',
        },
        pink: {
          brand: '#E94E9C',
        },
        navy: {
          dark: '#14152B',
          soft: '#1E2040',
        },
        bglight: '#FDF6F0',
        // matches the hero plate's own backdrop so the image merges into the section
        herobg: '#F6F6F6',
        textdark: '#111827',
        textmuted: '#6B7280',
      },
      fontFamily: {
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #6C4EE3, #E94E9C, #F97316)',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      maxWidth: {
        site: '1200px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(17, 24, 39, 0.06)',
        'card-hover': '0 12px 28px rgba(108, 78, 227, 0.16)',
        btn: '0 6px 18px rgba(108, 78, 227, 0.35)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
