/**
 * HistoryPage - Storico servizi
 * 
 * Mostra la lista dei servizi già svolti.
 * Include filtri e ordinamento (per data, treno, stazione).
 */
import { Box, Typography } from '@mui/material';

const HistoryPage = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Storico
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Lista servizi svolti - in costruzione
      </Typography>
    </Box>
  );
};

export default HistoryPage;
