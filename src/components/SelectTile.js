import React from 'react';
import ButtonBase from '@mui/material/ButtonBase';

// A tappable option that shows clearly, not by colour alone, whether it is picked.
const SelectTile = ({ selected, children, sx, ...props }) => (
  <ButtonBase
    aria-pressed={selected}
    sx={{
      minHeight: 44,
      px: 1.5,
      py: 1,
      borderRadius: 1,
      fontFamily: 'inherit',
      fontSize: '1rem',
      fontWeight: 600,
      border: '2px solid',
      borderColor: selected ? 'primary.main' : 'divider',
      bgcolor: selected ? 'primary.main' : 'transparent',
      color: selected ? 'primary.contrastText' : 'text.primary',
      '&.Mui-focusVisible': { outline: '3px solid #FFFFFF', outlineOffset: 2 },
      ...sx,
    }}
    {...props}
  >
    {children}
  </ButtonBase>
);

export default SelectTile;
