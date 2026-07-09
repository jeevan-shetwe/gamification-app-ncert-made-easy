import { useState, useEffect } from 'react';

export const useTheme = () => {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('ncert_theme') || 'rainbow';
  });

  const setTheme = (newTheme) => {
    localStorage.setItem('ncert_theme', newTheme);
    setThemeState(newTheme);
  };

  useEffect(() => {
    document.body.classList.remove('theme-dark', 'theme-rainbow');
    if (theme && theme !== 'light') {
      document.body.classList.add(`theme-${theme}`);
    }
  }, [theme]);

  return { theme, setTheme };
};
