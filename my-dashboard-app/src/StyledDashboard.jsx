
import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, 
  LineChart, Line, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Chip,
  Stack,
  Container,
  IconButton,
  Avatar,
  ThemeProvider,
  createTheme
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  FilterList as FilterIcon, 
  Analytics as AnalyticsIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  AccountCircle as ProfileIcon
} from '@mui/icons-material';

const StyledDashboard = ({ data }) => {
  const [mode, setMode] = useState('light');
  const [filters, setFilters] = useState({
    endYear: '',
    topics: '',
    sector: '',
    region: '',
    pestle: '',
    source: ''
  });

  // Theme Configuration
  const theme = createTheme({
    palette: {
      mode: mode,
      primary: {
        main: mode === 'light' ? '#1976d2' : '#90caf9',
      },
      background: {
        default: mode === 'light' ? '#f4f6f9' : '#121212',
        paper: mode === 'light' ? '#ffffff' : '#1d1d1d'
      },
      text: {
        primary: mode === 'light' ? '#1a1a2e' : '#ffffff'
      }
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            marginBottom: '24px',
            width: '100%',
            boxShadow: mode === 'light' 
              ? '0 4px 6px rgba(0,0,0,0.1)' 
              : '0 4px 6px rgba(255,255,255,0.1)'
          }
        }
      },
      MuiFormControl: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12
            }
          }
        }
      },
      MuiTypography: {
        styleOverrides: {
          h4: {
            color: mode === 'light' ? '#1a1a2e' : '#ffffff',
            fontWeight: 600
          }
        }
      }
    }
  });

  // Toggle Dark/Light Mode
  const toggleColorMode = () => {
    setMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  };

  // Filtering Logic
  const filteredData = useMemo(() => {
    return data.filter(item => 
      (!filters.endYear || item.end_year == filters.endYear) &&
      (!filters.topics || item.topic === filters.topics) &&
      (!filters.sector || item.sector === filters.sector) &&
      (!filters.region || item.region === filters.region) &&
      (!filters.pestle || item.pestle === filters.pestle) &&
      (!filters.source || item.source === filters.source)
    );
  }, [data, filters]);

  // Filter Options
  const filterOptions = useMemo(() => ({
    endYears: [...new Set(data.map(d => d.end_year).filter(Boolean))],
    topics: [...new Set(data.map(d => d.topic).filter(Boolean))],
    sectors: [...new Set(data.map(d => d.sector).filter(Boolean))],
    regions: [...new Set(data.map(d => d.region).filter(Boolean))],
    pestles: [...new Set(data.map(d => d.pestle).filter(Boolean))],
    sources: [...new Set(data.map(d => d.source).filter(Boolean))]
  }), [data]);

  // Data Transformations
  const intensityData = filteredData.map(item => ({
    name: item.topic || 'Unknown',
    intensity: item.intensity || 0
  }));

  const pieData = filteredData.map(item => ({
    name: item.sector || 'Unknown',
    value: item.relevance || 0
  }));

  const lineData = filteredData.map(item => ({
    name: item.region || 'Unknown',
    likelihood: item.likelihood || 0
  }));

  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{ 
          width: '100vw', 
          minHeight: '100vh', 
          backgroundColor: theme.palette.background.default,
          overflowX: 'hidden',
          overflowY: 'auto',
          margin: 0,
          padding: 0
        }}
      >
        <Container 
          maxWidth="xl" 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh',
            padding: '24px !important'
          }}
        >
          {/* Header with Profile and Theme Toggle */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: 3 
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DashboardIcon 
                sx={{ 
                  marginRight: 2, 
                  color: mode === 'light' ? '#1976d2' : 'primary.main' 
                }} 
              />
              <Typography 
                variant="h4" 
                component="h1"
                sx={{ 
                  color: mode === 'light' ? '#1a1a2e' : 'white',
                  fontWeight: 600
                }}
              >
                Strategic Insights Dashboard
              </Typography>
            </Box>
            <Box>
              <IconButton onClick={toggleColorMode} color="inherit">
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
              <IconButton color="inherit">
                <Avatar sx={{ borderRadius: '50%' }}>
                  <ProfileIcon />
                </Avatar>
              </IconButton>
            </Box>
          </Box>

          {/* Filters Section */}
          <Box sx={{ width: '100%', marginBottom: 3 }}>
            <Card>
              <CardContent>
                <Stack 
                  direction="row" 
                  spacing={3} 
                  alignItems="center" 
                  justifyContent="center"
                  flexWrap="wrap"
                >
                  <FilterIcon sx={{ color: 'text.secondary' }} />
                  {Object.entries(filters).map(([key, value]) => (
                    <FormControl key={key} sx={{ 
                      minWidth: 150, 
                      margin: 1,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3
                      }
                    }}>
                      <InputLabel>{key.charAt(0).toUpperCase() + key.slice(1)}</InputLabel>
                      <Select
                        value={value}
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        onChange={(e) => setFilters(prev => ({ ...prev, [key]: e.target.value }))}
                        sx={{
                          borderRadius: 3
                        }}
                      >
                        <MenuItem value="">All</MenuItem>
                        {filterOptions[`${key}s`]?.map(option => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Box>

          {/* Active Filters */}
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: 3 }}>
            <Stack direction="row" spacing={2}>
              {Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => (
                  <Chip
                    key={key}
                    label={`${key}: ${value}`}
                    onDelete={() => setFilters(prev => ({ ...prev, [key]: '' }))}
                    color="primary"
                    variant="outlined"
                    sx={{ borderRadius: 3 }}
                  />
                ))}
            </Stack>
          </Box>

          {/* Visualization Cards */}
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              width: '100%', 
              gap: 4 
            }}
          >
            {/* Intensity by Topic */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Intensity by Topic
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={intensityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="intensity" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Relevance by Sector */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Relevance by Sector
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={150}
                      fill="#8884d8"
                      label
                    />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Likelihood by Region */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Likelihood by Region
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="likelihood" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default StyledDashboard;