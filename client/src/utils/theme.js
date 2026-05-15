import { createTheme } from '@mui/material/styles';

export const gradients = {
  primary: 'linear-gradient(135deg, #8B5CF6 0%, #2563EB 100%)',
  accent: 'linear-gradient(135deg, #06B6D4 0%, #EC4899 100%)',
  surface: 'linear-gradient(145deg, rgba(30, 41, 59, 0.88), rgba(15, 23, 42, 0.78))'
};

export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0F172A',
      paper: '#1E293B'
    },
    primary: { main: '#8B5CF6' },
    secondary: { main: '#06B6D4' },
    error: { main: '#FB7185' },
    text: {
      primary: '#FFFFFF',
      secondary: '#CBD5E1'
    }
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: 'none' }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          padding: '10px 18px'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: gradients.surface,
          border: '1px solid rgba(148, 163, 184, 0.16)',
          backdropFilter: 'blur(18px)'
        }
      }
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' }
    }
  }
});
