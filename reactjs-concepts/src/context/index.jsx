import { createContext, useState } from 'react';

// Create the context
export const GlobalContext = createContext(null);

function GlobalState({ children }) {
  const [theme, setTheme] = useState('light');

  const handleChangeThemeOnButtonClick = () => {
    setTheme(theme === 'light' ? 'black' : 'light');
  };

  return (
    <GlobalContext.Provider value={{ theme, handleChangeThemeOnButtonClick }}>
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalState;
