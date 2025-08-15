import { createTheme } from '@mui/material/styles';

// Modern color palette
const colors = {
  primary: {
    main: '#FF5A5F', // Vibrant red for primary actions
    light: '#FF8A8F',
    dark: '#E5484D',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#00C2B8', // Teal for secondary elements
    light: '#4DDBD3',
    dark: '#00A39B',
    contrastText: '#FFFFFF',
  },
  background: {
    default: '#F8F9FA',
    paper: '#FFFFFF',
    dark: '#F0F2F5',
  },
  text: {
    primary: '#2D3748',
    secondary: '#718096',
    disabled: '#A0AEC0',
  },
  success: {
    main: '#38B2AC',
    light: '#4FD1C5',
    dark: '#2C7A7B',
  },
  error: {
    main: '#E53E3E',
    light: '#FC8181',
    dark: '#C53030',
  },
  warning: {
    main: '#ED8936',
    light: '#F6AD55',
    dark: '#C05621',
  },
  info: {
    main: '#4299E1',
    light: '#63B3ED',
    dark: '#3182CE',
  },
  divider: 'rgba(0, 0, 0, 0.08)',
};

// Typography settings
const typography = {
  fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontWeight: 700,
    fontSize: '2.5rem',
    lineHeight: 1.2,
    letterSpacing: '-0.01562em',
  },
  h2: {
    fontWeight: 700,
    fontSize: '2rem',
    lineHeight: 1.2,
    letterSpacing: '-0.00833em',
  },
  h3: {
    fontWeight: 600,
    fontSize: '1.75rem',
    lineHeight: 1.2,
    letterSpacing: '0em',
  },
  h4: {
    fontWeight: 600,
    fontSize: '1.5rem',
    lineHeight: 1.2,
    letterSpacing: '0.00735em',
  },
  h5: {
    fontWeight: 600,
    fontSize: '1.25rem',
    lineHeight: 1.2,
    letterSpacing: '0em',
  },
  h6: {
    fontWeight: 600,
    fontSize: '1rem',
    lineHeight: 1.2,
    letterSpacing: '0.0075em',
  },
  subtitle1: {
    fontWeight: 500,
    fontSize: '1rem',
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
  },
  subtitle2: {
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.5,
    letterSpacing: '0.00714em',
  },
  body1: {
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
  },
  body2: {
    fontWeight: 400,
    fontSize: '0.875rem',
    lineHeight: 1.5,
    letterSpacing: '0.01071em',
  },
  button: {
    fontWeight: 600,
    fontSize: '0.875rem',
    lineHeight: 1.75,
    letterSpacing: '0.02857em',
    textTransform: 'none',
  },
  caption: {
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.66,
    letterSpacing: '0.03333em',
  },
  overline: {
    fontWeight: 600,
    fontSize: '0.75rem',
    lineHeight: 2.66,
    letterSpacing: '0.08333em',
    textTransform: 'uppercase',
  },
};

// Component overrides
const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        padding: '10px 24px',
        boxShadow: 'none',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        },
      },
      contained: {
        '&:hover': {
          boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
        },
      },
      outlined: {
        borderWidth: 2,
        '&:hover': {
          borderWidth: 2,
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      rounded: {
        borderRadius: 12,
      },
      elevation1: {
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.05)',
      },
      elevation2: {
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
      },
      elevation3: {
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 8,
          '& fieldset': {
            borderColor: 'rgba(0, 0, 0, 0.12)',
            transition: 'border-color 0.2s ease-in-out',
          },
          '&:hover fieldset': {
            borderColor: colors.primary.main,
          },
          '&.Mui-focused fieldset': {
            borderWidth: 2,
          },
        },
      },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: {
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        fontWeight: 500,
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        fontWeight: 600,
        textTransform: 'none',
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: 8,
      },
    },
  },
};

// Create and export the theme
const theme = createTheme({
  palette: colors,
  typography,
  components,
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0 2px 4px rgba(0, 0, 0, 0.05)',
    '0 4px 8px rgba(0, 0, 0, 0.05)',
    '0 6px 12px rgba(0, 0, 0, 0.08)',
    '0 8px 16px rgba(0, 0, 0, 0.08)',
    '0 10px 20px rgba(0, 0, 0, 0.1)',
    '0 12px 24px rgba(0, 0, 0, 0.1)',
    '0 14px 28px rgba(0, 0, 0, 0.12)',
    '0 16px 32px rgba(0, 0, 0, 0.12)',
    '0 18px 36px rgba(0, 0, 0, 0.14)',
    '0 20px 40px rgba(0, 0, 0, 0.14)',
    '0 22px 44px rgba(0, 0, 0, 0.16)',
    '0 24px 48px rgba(0, 0, 0, 0.16)',
    '0 26px 52px rgba(0, 0, 0, 0.18)',
    '0 28px 56px rgba(0, 0, 0, 0.18)',
    '0 30px 60px rgba(0, 0, 0, 0.2)',
    '0 32px 64px rgba(0, 0, 0, 0.2)',
    '0 34px 68px rgba(0, 0, 0, 0.22)',
    '0 36px 72px rgba(0, 0, 0, 0.22)',
    '0 38px 76px rgba(0, 0, 0, 0.24)',
    '0 40px 80px rgba(0, 0, 0, 0.24)',
    '0 42px 84px rgba(0, 0, 0, 0.26)',
    '0 44px 88px rgba(0, 0, 0, 0.26)',
    '0 46px 92px rgba(0, 0, 0, 0.28)',
    '0 48px 96px rgba(0, 0, 0, 0.28)',
  ],
});

export default theme;