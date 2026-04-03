import { createContext, useContext } from 'react';

export const ThemeContext = createContext({ darkMode: true });

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeContext.Provider');
  return context;
};
