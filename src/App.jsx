import React from 'react';
import { 
  Container, 
  Typography, 
  CssBaseline, 
  ThemeProvider, 
  createTheme,
  Box 
} from '@mui/material';
import CountriesTable from './CountriesTable';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <Container>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            align="center" 
            sx={{ 
              pt: 4,
              pb: 2,
              fontWeight: 'bold',
              color: 'primary.main'
            }}
          >
            Countries of the World
          </Typography>
          <Typography 
            variant="subtitle1" 
            align="center" 
            color="text.secondary"
            sx={{ pb: 2 }}
          >
            Explore information about all countries
          </Typography>
          <CountriesTable />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
