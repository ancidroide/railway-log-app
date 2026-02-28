import { createTheme } from '@mui/material/styles';

/**
 * Tema Material UI per l'app ferroviaria
 * 
 * Colori ispirati alle divise e logo ferroviario:
 * - Verde #2E7D32 (verde FS)
 * - Bianco/grigio chiaro per sfondi
 * - Arancione per accenti
 */
const theme = createTheme({
  // Palette colori
  palette: {
    primary: {
      main: '#2E7D32',        // Verde FS (Ferrovie dello Stato)
      light: '#60ad5e',
      dark: '#005005',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff6f00',        // Arancione per accenti
      light: '#ffa040',
      dark: '#c43e00',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',     // Grigio chiaro
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
  },

  // Typography - Font ottimizzato per mobile
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '0.875rem',   // 14px - leggibile su mobile
    },
    body2: {
      fontSize: '0.75rem',    // 12px
    },
    button: {
      textTransform: 'none',  // No uppercase
      fontWeight: 500,
    },
  },

  // Componenti
  components: {
    // Bottom Navigation
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          height: 90,         // Altezza standard
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          minWidth: 'auto',
          flex: 1,
          // Rimuovi focus outline blu
          '&:focus': {
            outline: 'none',
          },
          '&:focus-visible': {
            outline: 'none',
          },
          // Label con dimensione fissa - stessa per tutti
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.7rem',
            display: 'block',
            opacity: 1,
          },
          '& .MuiSvgIcon-root': {
            fontSize: '1.5rem',
          },
        },
        // Stesso stile per selected
        selected: {
          color: '#2E7D32',
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.7rem',
          },
          '& .MuiSvgIcon-root': {
            fontSize: '1.5rem',
          },
        },
      },
    },

    // Card per servizi e treni
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
      },
    },

    // Button
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
      },
    },

    // TextField per form
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },

    // DateCalendar - larghezza piena
    MuiDateCalendar: {
      styleOverrides: {
        root: {
          width: '100%',
          maxWidth: 'none',
        },
      },
    },

    MuiPickersCalendarHeader: {
      styleOverrides: {
        root: {
          width: '100%',
          maxWidth: 'none',
          // Rimuovi bordo blu dalle frecce
          '& .MuiIconButton-root': {
            '&:focus': {
              outline: 'none',
            },
            '&:focus-visible': {
              outline: 'none',
            },
          },
        },
      },
    },

    MuiDayCalendar: {
      styleOverrides: {
        root: {
          width: '100%',
          maxWidth: 'none',
          // Rimuovi bordo blu dai giorni
          '& .MuiPickersDay-root': {
            '&:focus': {
              outline: 'none',
            },
            '&:focus-visible': {
              outline: 'none',
            },
            '&.Mui-selected': {
              outline: 'none',
            },
          },
        },
      },
    },
  },

  // Formattazione
  shape: {
    borderRadius: 8,
  },
});

export default theme;
