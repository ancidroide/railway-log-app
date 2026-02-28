/**
 * CalendarPage - Vista mensile del calendario
 * 
 * Mostra un calendario mensile con indicatori per i giorni con servizio.
 * Toccando un giorno si apre la visualizzazione del servizio.
 */

// 1. Import
import { useState } from "react";
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Typography, Box } from "@mui/material";

// 2. Componente
const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());

  return (
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', minHeight: '100%', width: '100%' }}>
      {/* Titolo */}
      <Typography variant="h4" component="h1" gutterBottom>
        Calendario
      </Typography>

      {/* Calendario */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          value={selectedDate}
          onChange={(newValue) => setSelectedDate(newValue)}
          sx={{ width: '100%', maxWidth: 'none' }}
        />
      </LocalizationProvider>

      {/* Data selezionata */}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
        Giorno selezionato: {selectedDate.format('DD MMMM YYYY')}
      </Typography>
    </Box>
  );
};

export default CalendarPage;

