import React, { createContext, useCallback, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { buildTheme } from '../theme';

const MODE_KEY = 'timchwai_color_mode';

export const ColorModeContext = createContext({ mode: 'light', toggleMode: () => {} });

// The pitch green look is the default for everyone; night mode is a choice.
const initialMode = () => {
  try {
    if (localStorage.getItem(MODE_KEY) === 'dark') return 'dark';
  } catch (error) {
    // localStorage unavailable; use the default
  }
  return 'light';
};

const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(initialMode);

  const toggleMode = useCallback(() => {
    setMode((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(MODE_KEY, next);
      } catch (error) {
        // not persisted; the choice still applies for this visit
      }
      return next;
    });
  }, []);

  const theme = useMemo(() => buildTheme(mode), [mode]);
  const value = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode]);

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default ThemeModeProvider;
