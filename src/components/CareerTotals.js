import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { careerTotals } from '../utils/career';
import { displayFont } from '../theme';

const BigNumber = ({ value, label }) => (
  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
    <Box component="span" sx={{ fontFamily: displayFont, fontWeight: 700, fontSize: '3.25rem', lineHeight: 1, color: 'primary.main' }}>
      {value}
    </Box>
    <Box component="span" sx={{ fontSize: '1.125rem', fontWeight: 600 }}>{label}</Box>
  </Box>
);

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
const line = ({ apps, goals }) => `${plural(apps, 'app')}, ${plural(goals, 'goal')}`;

const CareerTotals = ({ careers }) => {
  const { clubs, country, all } = careerTotals(careers);
  if (all.apps === 0) return null;

  return (
    <Box component="section" aria-label="Career totals">
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 4 }}>
        <BigNumber value={all.apps} label={all.apps === 1 ? 'app' : 'apps'} />
        <BigNumber value={all.goals} label={all.goals === 1 ? 'goal' : 'goals'} />
      </Box>
      {clubs.apps > 0 && country.apps > 0 && (
        <Typography sx={{ mt: 0.75, fontSize: '0.9375rem', color: 'text.secondary' }}>
          Clubs: {line(clubs)}
          <br />
          Country: {line(country)}
        </Typography>
      )}
    </Box>
  );
};

export default CareerTotals;
