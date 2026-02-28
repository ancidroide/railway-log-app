/**
 * SettingsPage - Impostazioni e profilo
 * 
 * Gestione profilo utente (nome, cognome, matricola, ruolo).
 * Possibilità di esportare i servizi in PDF/TXT/HTML.
 */
import { Box, Typography } from '@mui/material';

const SettingsPage = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Impostazioni
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Profilo e export - in costruzione
      </Typography>
    </Box>
  );
};

export default SettingsPage;
