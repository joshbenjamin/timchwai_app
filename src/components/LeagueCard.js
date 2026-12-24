import React from 'react';
import Box from '@mui/material/Box';
import SelectTile from './SelectTile';

const LeagueCard = ({ league, onLeagueClick, isSelected }) => (
  <SelectTile
    selected={isSelected}
    onClick={() => onLeagueClick(league.id)}
    sx={{ p: 0, flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start', overflow: 'hidden', height: '100%' }}
  >
    {/* League logos are drawn for a white background. */}
    <Box sx={{ height: 84, p: 1.5, bgcolor: '#FFFFFF', color: '#08301F', display: 'grid', placeItems: 'center' }}>
      {league.image ? (
        <Box
          component="img"
          src={`${league.image}?t_cache=public,max-age=31536000`}
          alt=""
          sx={{ maxWidth: '100%', height: 60, objectFit: 'contain', display: 'block' }}
        />
      ) : (
        <span>{league.name.split(' ').map((word) => word[0]).join('')}</span>
      )}
    </Box>
    <Box sx={{ p: 1, flex: 1, display: 'grid', placeItems: 'center', lineHeight: 1.2 }}>{league.name}</Box>
  </SelectTile>
);

export default LeagueCard;
