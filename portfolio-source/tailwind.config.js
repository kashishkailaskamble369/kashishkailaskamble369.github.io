/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ivory: '#F5F2EA', ivory2: '#ECE7DB', ink: '#171717', ink2: '#3a3836', mute: '#76716a', wine: '#A61936', coral: '#FF574D', line: '#d9d3c6' },
      fontFamily: { display: ['Anton', 'Impact', 'sans-serif'], serif: ['"Instrument Serif"', 'Georgia', 'serif'], sans: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'] },
    },
  },
  plugins: [],
};
