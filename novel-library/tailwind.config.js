// tailwind.config.js
export default {
  // ISTO PRECISA ESTAR AQUI para que seu código React funcione
  // ao adicionar a classe 'dark' ao <html>.
  darkMode: 'class',

  content: [
    // Garanta que todos os seus arquivos React sejam listados aqui
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
