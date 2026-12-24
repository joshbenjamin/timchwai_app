import React from 'react';
import Box from '@mui/material/Box';

// Club badge. The faint light edge keeps dark badges visible on the green.
const Badge = ({ team, size = 30 }) => (
  <Box sx={{ width: size, height: size, flex: 'none' }}>
    {team && team.image && (
      <Box
        component="img"
        src={`${team.image}?t_cache=public,max-age=31536000`}
        alt=""
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 0 1px rgba(255, 255, 255, 0.8))',
        }}
      />
    )}
  </Box>
);

export default Badge;
