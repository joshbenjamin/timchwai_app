import React from 'react';
import Box from '@mui/material/Box';
import Navbar from './Navbar';

const Page = ({ children }) => (
  <Box sx={{ minHeight: '100vh', '@supports (min-height: 100dvh)': { minHeight: '100dvh' }, display: 'flex', flexDirection: 'column' }}>
    <Navbar />
    {children}
  </Box>
);

export default Page;
