import React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/system';
import Badge from './Badge';
import CareerTable from './CareerTable';
import CareerTotals from './CareerTotals';

const reveal = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
`;

const formatDate = (date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

const metersToFeetAndInches = (meters) => {
  const totalInches = Math.round(meters * 39.3701);
  return `${Math.floor(totalInches / 12)} ft ${totalInches % 12} in`;
};

const resultText = (status, count) => {
  if (status === 'correct') return `Correct, in ${count} ${count === 1 ? 'guess' : 'guesses'}`;
  if (status === 'lost') return 'Out of guesses. It was';
  return 'The answer was';
};

const Fact = ({ label, children }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
    <Box component="dt" sx={{ color: 'text.secondary' }}>{label}</Box>
    <Box component="dd" sx={{ m: 0, fontWeight: 600, textAlign: 'right' }}>{children}</Box>
  </Box>
);

// The player profile, shown when a round is over.
const PlayerCard = ({ player, status, guessCount }) => {
  const careers = player.Careers || [];
  const clubs = careers.filter((career) => career.type === 'SENIOR' && career.Team.image);
  const positions = player.positions || [];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: player.image ? '380px minmax(0, 1fr)' : 'minmax(0, 1fr)' },
        columnGap: 4,
        width: '100%',
        maxWidth: player.image ? 1040 : 640,
        mx: 'auto',
        pb: 3,
        animation: `${reveal} 400ms ease-out`,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    >
      {player.image && (
        <Box
          component="img"
          src={`${player.image}?t_cache=public,max-age=31536000`}
          alt={player.name}
          sx={{
            width: '100%',
            height: { xs: 390, md: 500 },
            objectFit: 'cover',
            objectPosition: 'center 20%',
            bgcolor: 'background.paper',
            display: 'block',
            mt: { md: 2.5 },
          }}
        />
      )}
      <Box sx={{ px: 2, pt: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box>
          <Typography role="status" sx={{ fontSize: '1.0625rem', fontWeight: 600, color: 'primary.main' }}>
            {resultText(status, guessCount)}
          </Typography>
          <Typography variant="h1" sx={{ overflowWrap: 'anywhere', textWrap: 'balance' }}>{player.name}</Typography>
        </Box>

        {clubs.length > 0 && (
          <Box aria-hidden="true" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {clubs.map((career) => <Badge key={career.id} team={career.Team} size={32} />)}
          </Box>
        )}

        <CareerTotals careers={careers} />

        <Box component="dl" sx={{ m: 0 }}>
          {player.full_name && player.full_name !== player.name && <Fact label="Full name">{player.full_name}</Fact>}
          {player.birth_date && <Fact label="Born">{formatDate(player.birth_date)}</Fact>}
          {player.birth_place && <Fact label="From">{player.birth_place}</Fact>}
          {positions.length > 0 && (
            <Fact label={positions.length > 1 ? 'Positions' : 'Position'}>{positions.join(', ')}</Fact>
          )}
          {Boolean(player.height) && (
            <Fact label="Height">{`${player.height.toFixed(2)} m (${metersToFeetAndInches(player.height)})`}</Fact>
          )}
          {player.wiki_link && (
            <Fact label="More">
              <Link color="inherit" href={`https://en.wikipedia.org/wiki/${player.wiki_link}`} target="_blank" rel="noopener">
                Wikipedia
              </Link>
            </Fact>
          )}
        </Box>

        <Box>
          <CareerTable careers={careers} />
        </Box>
      </Box>
    </Box>
  );
};

export default PlayerCard;
