import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import BottomPanel from './BottomPanel';
import { MAX_GUESSES } from '../hooks/useRound';

// Shown once a round is over: streak, next player and share.
const GeneratePlayerBar = ({ player, status, guesses, stats, onNext, nextLabel = 'Next player', secondary }) => {
  const [message, setMessage] = useState('');

  const share = async () => {
    const url = `${window.location.origin}/player/${player.id}`;
    const text =
      status === 'correct'
        ? `TIMCHWAI: I got this player in ${guesses.length}/${MAX_GUESSES}. Can you?`
        : 'TIMCHWAI: this player beat me. Can you get it?';
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setMessage('Link copied');
      }
    } catch (error) {
      if (error.name !== 'AbortError') setMessage('Could not share the link');
    }
  };

  return (
    <BottomPanel>
      {stats && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '0.9375rem' }}>
            Streak <Box component="b" sx={{ color: 'primary.main' }}>{stats.streak}</Box>
          </Typography>
          <Typography sx={{ fontSize: '0.9375rem' }}>
            Best <b>{stats.best}</b>
          </Typography>
        </Box>
      )}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button variant="contained" onClick={onNext} sx={{ flex: 1 }}>
          {nextLabel}
        </Button>
        <Button variant="outlined" color="secondary" onClick={share}>
          Share
        </Button>
      </Box>
      {secondary}
      <Snackbar
        open={message !== ''}
        autoHideDuration={2500}
        onClose={() => setMessage('')}
        message={message}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      />
    </BottomPanel>
  );
};

export default GeneratePlayerBar;
