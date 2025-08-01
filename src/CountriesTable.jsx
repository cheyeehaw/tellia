import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  CircularProgress,
  Box,
  Typography,
  TextField,
  Container,
  InputAdornment,
  useTheme,
  useMediaQuery
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';

const CountriesTable = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState('');
  const [order, setOrder] = useState('asc');
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,region,population,cca3');
        setCountries(response.data);
        setFilteredCountries(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error details:', err);
        setError(`Failed to fetch countries data: ${err.message}`);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Handle search
  useEffect(() => {
    const results = countries.filter(country =>
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(results);
  }, [searchTerm, countries]);

  // Handle sorting
  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);

    const sortedData = [...filteredCountries].sort((a, b) => {
      let aValue = property === 'name' ? a.name.common : a[property];
      let bValue = property === 'name' ? b.name.common : b[property];

      if (property === 'population') {
        aValue = parseInt(aValue) || 0;
        bValue = parseInt(bValue) || 0;
      }

      if (isAsc) {
        return aValue > bValue ? -1 : 1;
      } else {
        return aValue < bValue ? -1 : 1;
      }
    });

    setFilteredCountries(sortedData);
  };

  if (loading) {
    return (
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading countries...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Search Bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search if you dare..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: 500, margin: 'auto', display: 'block' }}
        />
      </Box>

      {/* Results count */}
      <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
        Showing {filteredCountries.length} of {countries.length} countries
      </Typography>

      {/* Table */}
      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table size={isMobile ? 'small' : 'medium'}>
          <TableHead>
            <TableRow>
              <TableCell>Flag</TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Country Name
                </TableSortLabel>
              </TableCell>
              {!isMobile && <TableCell>Region</TableCell>}
              <TableCell align="right">
                <TableSortLabel
                  active={orderBy === 'population'}
                  direction={orderBy === 'population' ? order : 'asc'}
                  onClick={() => handleSort('population')}
                >
                  Population
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <TableRow 
                  key={country.cca3}
                  hover
                  sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
                >
                  <TableCell>
                    <img 
                      src={country.flags.png} 
                      alt={`${country.name.common} flag`}
                      style={{ 
                        width: isMobile ? 30 : 50, 
                        height: 'auto', 
                        border: '1px solid #ddd',
                        borderRadius: '4px'
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant={isMobile ? 'body2' : 'body1'}>
                      {country.name.common}
                    </Typography>
                    {isMobile && (
                      <Typography variant="caption" color="text.secondary">
                        {country.region || 'N/A'}
                      </Typography>
                    )}
                  </TableCell>
                  {!isMobile && (
                    <TableCell>{country.region || 'N/A'}</TableCell>
                  )}
                  <TableCell align="right">
                    <Typography variant={isMobile ? 'body2' : 'body1'}>
                      {country.population.toLocaleString()}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={isMobile ? 3 : 4} align="center">
                  <Typography variant="body1" sx={{ py: 3 }}>
                    No countries found matching "{searchTerm}"
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default CountriesTable;