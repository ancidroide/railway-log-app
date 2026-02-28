import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BottomNavigation, BottomNavigationAction, Paper, Box, useMediaQuery, useTheme } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';

/**
 * Layout - Layout principale con Bottom Navigation
 * 
 * Wrapper che include la Bottom Navigation fissa in basso
 * e il contenuto della pagina corrente.
 * 
 * Su mobile (xs, sm): mostra solo icone
 * Su desktop (md+): mostra icone + label
 */
const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  
  // Indice della tab corrente basato sul path
  const getValue = () => {
    switch (location.pathname) {
      case '/': return 0;
      case '/nuovo': return 1;
      case '/storico': return 2;
      case '/impostazioni': return 3;
      default: return 0;
    }
  };

  const [value, setValue] = useState(getValue());

  // Gestione cambio tab
  const handleChange = (event, newValue) => {
    setValue(newValue);
    switch (newValue) {
      case 0: navigate('/'); break;
      case 1: navigate('/nuovo'); break;
      case 2: navigate('/storico'); break;
      case 3: navigate('/impostazioni'); break;
      default: navigate('/');
    }
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      pb: 'calc(80px + env(safe-area-inset-bottom, 0px))'
    }}>
      {/* Contenuto principale */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        {children}
      </Box>

      {/* Bottom Navigation fissa in basso */}
      <Paper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0,
          zIndex: 1000,
          paddingBottom: 'env(safe-area-inset-bottom, 8px)',
          paddingLeft: 'env(safe-area-inset-left, 0px)',
          paddingRight: 'env(safe-area-inset-right, 0px)'
        }} 
        elevation={3}
      >
        <BottomNavigation
          value={value}
          onChange={handleChange}
          showLabels={!isMobileScreen}
          sx={{
            '& .MuiBottomNavigationAction-root': {
              minWidth: 'auto',
              padding: '4px 8px',
              margin: 0,
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.7rem !important',
            },
            '& .Mui-selected .MuiBottomNavigationAction-label': {
              fontSize: '0.7rem !important',
            }
          }}
        >
          <BottomNavigationAction 
            label="Calendario" 
            icon={<CalendarMonthIcon />}
            title="Calendario"
          />
          <BottomNavigationAction 
            label="Nuovo" 
            icon={<AddCircleOutlineIcon />}
            title="Nuovo Servizio"
          />
          <BottomNavigationAction 
            label="Storico" 
            icon={<HistoryIcon />}
            title="Storico"
          />
          <BottomNavigationAction 
            label="Impostazioni" 
            icon={<SettingsIcon />}
            title="Impostazioni"
          />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
export default Layout;
