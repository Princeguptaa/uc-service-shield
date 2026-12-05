/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        uc: {
          canvas: '#FFFFFF',
          soft: '#F5F5F7',
          ink: '#0F0F0F',
          muted: '#6E6E73',
          border: '#E5E5EA',
          purple: '#6E42E5',
          'purple-soft': '#F3EFFE',
          shield: '#16A34A',
          'shield-soft': '#ECFDF3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        phone: '0 24px 60px -15px rgba(15, 15, 15, 0.22), 0 0 0 1px rgba(15, 15, 15, 0.08)',
        card: '0 1px 3px rgba(15, 15, 15, 0.05)',
      },
    },
  },
  plugins: [],
};
