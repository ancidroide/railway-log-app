/**
 * NewServicePage - Creazione nuovo servizio
 * 
 * Permette di creare un nuovo servizio per il giorno corrente.
 * Include form per data, ruolo e lista treni.
 */
import { Box, Typography } from '@mui/material';

const NewServicePage = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Nuovo Servizio
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Creazione servizio - in costruzione
      </Typography>
    </Box>
  );
};

export default NewServicePage;
