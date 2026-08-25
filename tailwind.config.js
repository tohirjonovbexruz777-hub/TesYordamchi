/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12151B',
        panel: '#1B1F27',
        panel2: '#232834',
        keycap: '#EDEAE0',
        keycap2: '#D8D3C4',
        amber: '#FFB454',
        blue: '#5AA9FF',
        mint: '#6EE7B7',
        muted: '#8A93A6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        key: '0 3px 0 0 #A9A398, 0 8px 16px -6px rgba(0,0,0,0.5)',
        keyPressed: '0 1px 0 0 #A9A398, 0 3px 8px -4px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        key: '8px',
      },
    },
  },
  plugins: [],
}
