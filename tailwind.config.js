export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 45px rgba(17, 57, 37, 0.12)',
      },
      backgroundImage: {
        'hero-light': 'radial-gradient(circle at top, rgba(102, 205, 170, 0.18), transparent 43%), radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.12), transparent 32%)',
        'hero-dark': 'radial-gradient(circle at top, rgba(94, 234, 212, 0.12), transparent 40%), radial-gradient(circle at bottom right, rgba(16, 185, 129, 0.14), transparent 35%)',
      },
    },
  },
  plugins: [],
};
