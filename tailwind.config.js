export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#1E4D8A',
        'primary-green': '#1FA783',
        'background-light': '#F8F9FA',
        'text-primary': '#333333',
        'text-secondary': '#666666',
        'border-color': '#E0E0E0',
      },
      fontFamily: {
        'sans': ['Roboto', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}