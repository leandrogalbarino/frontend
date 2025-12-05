import { createContext } from 'react';

const defaultThemeContext = {
  theme: 'white', 
  toggleTheme: () => {}, 
};

export const ThemeContext = createContext(defaultThemeContext);
