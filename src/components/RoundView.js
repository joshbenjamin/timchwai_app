import React, { useContext } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { visuallyHidden } from '@mui/utils';
import CareerTable from './CareerTable';
import GeneratePlayerBar from './GeneratePlayerBar';
import LoadingAnimation from './LoadingAnimation/LoadingAnimation';
import PlayerCard from './PlayerCard';
import PlayerContext from './PlayerContext';
import PlayerSearchBar from './PlayerSearchBar';

// A round from loading to answer, shared by every game mode.
const RoundView = ({ round, ranked = true, onRetry, onNext, nextLabel, secondary }) => {
  const players = useContext(PlayerContext);
  const { player, guesses, status, stats, guess, giveUp } = round;

  if (status === 'loading') {
    return (
      <Box role="status" aria-label="Loading player" sx={{ flex: 1, display: 'grid', placeItems: 'center' }}>
        <LoadingAnimation />
      </Box>
    );
  }

  if (status === 'error') {
    return (
      <Box role="alert" sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, p: 3, textAlign: 'center' }}>
        <Typography variant="h2">Couldn’t load a player</Typography>
        <Typography color="text.secondary">Check your connection, or try again in a moment.</Typography>
        <Button variant="contained" onClick={onRetry}>Try again</Button>
        {secondary}
      </Box>
    );
  }

  if (status === 'playing') {
    return (
      <>
        <Box component="main" sx={{ flex: 1, width: '100%', maxWidth: 672, mx: 'auto', px: 2, pb: 2 }}>
          <Typography component="h1" sx={visuallyHidden}>This is my career history, who am I?</Typography>
          <CareerTable careers={player.Careers || []} />
        </Box>
        <PlayerSearchBar key={player.id} player={player} players={players} guesses={guesses} onGuess={guess} onGiveUp={giveUp} />
      </>
    );
  }

  return (
    <>
      <Box component="main" sx={{ flex: 1 }}>
        <PlayerCard player={player} status={status} guessCount={guesses.length} />
      </Box>
      <GeneratePlayerBar
        player={player}
        status={status}
        guesses={guesses}
        stats={ranked ? stats : null}
        onNext={onNext}
        nextLabel={nextLabel}
        secondary={secondary}
      />
    </>
  );
};

export default RoundView;
