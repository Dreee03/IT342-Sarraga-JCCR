module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        jccr: {
          bg: '#0A0A0A',
          surface: '#161616',
          border: '#262626',
          text: '#FFFFFF',
          muted: '#A3A3A3',
          accent: '#F97316'
        }
      },
      borderRadius: {
        md: '8px',
        xl: '12px'
      }
    }
  },
  plugins: []
};
