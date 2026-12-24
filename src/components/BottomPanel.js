import React from 'react';
import Box from '@mui/material/Box';

// The strip of controls that stays within thumb reach at the bottom of the screen.
const BottomPanel = ({ children, ...props }) => (
  <Box
    sx={{
      position: 'sticky',
      bottom: 0,
      zIndex: 'appBar',
      bgcolor: 'background.paper',
      pt: 1.5,
      px: 2,
      pb: 'calc(16px + env(safe-area-inset-bottom))',
    }}
    {...props}
  >
    <Box sx={{ maxWidth: 640, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 1.25 }}>{children}</Box>
  </Box>
);

export default BottomPanel;
