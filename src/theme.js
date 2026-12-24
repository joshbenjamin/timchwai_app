import { createTheme } from '@mui/material/styles';

export const displayFont = "'Barlow Condensed', 'Arial Narrow', sans-serif";
const bodyFont = "'Barlow', 'Helvetica Neue', Arial, sans-serif";

// Under the lights: pitch green by default, a darker pitch for night mode.
// Both are dark surfaces, so MUI always runs in its dark palette.
export const buildTheme = (mode) => {
  const night = mode === 'dark';
  const pitch = night ? '#0A2218' : '#0D4A31';
  const panel = night ? '#05130D' : '#08301F';

  return createTheme({
    palette: {
      mode: 'dark',
      primary: { main: '#FFC83D', contrastText: '#08301F' },
      secondary: { main: '#CFE5D6', contrastText: '#08301F' },
      background: { default: pitch, paper: panel },
      text: { primary: '#FFFFFF', secondary: '#CFE5D6' },
      divider: 'rgba(255, 255, 255, 0.16)',
    },
    shape: { borderRadius: 6 },
    typography: {
      fontFamily: bodyFont,
      h1: { fontFamily: displayFont, fontWeight: 700, fontSize: 'clamp(2.75rem, 15vw, 3.875rem)', lineHeight: 1 },
      h2: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.3 },
      button: { textTransform: 'none', fontWeight: 600, fontSize: '1.125rem' },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: 52, paddingLeft: 22, paddingRight: 22 },
          outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
          text: { minHeight: 44, padding: '0 4px', fontSize: '0.875rem', textDecoration: 'underline' },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
  });
};
