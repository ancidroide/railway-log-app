import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import Layout from './components/Layout';
import theme from './theme/theme';

// Pagine
import CalendarPage from './pages/Calendar';
import NewServicePage from './pages/NewService';
import HistoryPage from './pages/History';
import SettingsPage from './pages/Settings';

/**
 * App - Componente principale
 * 
 * Setup del Router e della struttura base dell'app.
 * Il Layout wrap tutte le pagine per fornire la Bottom Navigation.
 * Il ThemeProvider applica il tema Material UI.
 */
const App = () => {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline normalizza i CSS tra browser */}
      <CssBaseline />
      
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<CalendarPage />} />
            <Route path="/nuovo" element={<NewServicePage />} />
            <Route path="/storico" element={<HistoryPage />} />
            <Route path="/impostazioni" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
