import React, { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/system';
import BottomPanel from './BottomPanel';
import PlayerNameInput from './PlayerNameInput';
import { MAX_GUESSES, sameName } from '../hooks/useRound';

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-8px); }
  40%, 80% { transform: translateX(8px); }
`;

// Each wrong guess unlocks the next hint, from vague to nearly there.
const hintsFor = (player) =>
  [
    player.positions && player.positions.length > 0 && player.positions.join(', '),
    player.birth_date && `born ${new Date(player.birth_date).getUTCFullYear()}`,
    player.birth_place && `from ${player.birth_place}`,
    player.height && `${player.height.toFixed(2)} m tall`,
    player.name_basic && `name starts with ${player.name_basic[0]}`,
  ].filter(Boolean);

const GuessDots = ({ used }) => (
  <Box role="img" aria-label={`${used} of ${MAX_GUESSES} guesses used`} sx={{ display: 'flex', gap: '5px' }}>
    {Array.from({ length: MAX_GUESSES }, (_, i) => (
      <Box
        key={i}
        component="span"
        sx={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          border: '2px solid',
          borderColor: i < used ? 'primary.main' : '#8DB79D',
          bgcolor: i < used ? 'primary.main' : 'transparent',
        }}
      />
    ))}
  </Box>
);

const PlayerSearchBar = ({ player, players, guesses, onGuess, onGiveUp }) => {
  const [value, setValue] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [notice, setNotice] = useState('');
  const [shaking, setShaking] = useState(false);

  const names = useMemo(() => [...new Set(players.map((p) => p.name_basic))], [players]);
  const hints = hintsFor(player).slice(0, guesses.length);

  const reject = (message) => {
    setNotice(message);
    setShaking(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = inputValue.trim();
    if (!name) return;

    if (guesses.some((g) => sameName(g, name))) {
      reject(`You already tried ${name}`);
      return;
    }
    // A typo should not cost a guess.
    const known = names.find((n) => sameName(n, name));
    if (names.length > 0 && !known && !sameName(name, player.name_basic)) {
      reject('Pick a player from the list');
      return;
    }
    setValue(null);
    setInputValue('');
    if (!sameName(name, player.name_basic)) reject(`Not ${known || name}`);
    onGuess(known || name);
  };

  return (
    <BottomPanel component="form" onSubmit={handleSubmit}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 1.5 }}>
        <Typography component="p" sx={{ fontSize: '0.875rem', lineHeight: 1.45 }}>
          {guesses.length === 0 && 'A wrong guess unlocks a hint'}
          {guesses.map((g) => (
            <Box key={g} component="s" sx={{ color: 'text.secondary', mr: 1 }}>
              {g}
            </Box>
          ))}
          {hints.length > 0 && (
            <Box component="span" sx={{ display: hints.length > 1 ? 'block' : 'inline' }}>
              {hints.length > 1 ? 'Hints: ' : 'Hint: '}
              <Box component="b" sx={{ color: 'primary.main' }}>{hints.join(' · ')}</Box>
            </Box>
          )}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto', my: -1 }}>
          <GuessDots used={guesses.length} />
          <Button variant="text" color="inherit" onClick={onGiveUp}>
            Give up
          </Button>
        </Box>
      </Box>

      <Typography
        role="status"
        sx={{ fontSize: '0.9375rem', fontWeight: 600, color: 'primary.main', '&:empty': { display: 'none' } }}
      >
        {notice}
      </Typography>

      <Box
        onAnimationEnd={() => setShaking(false)}
        sx={{
          display: 'flex',
          gap: 1,
          animation: shaking ? `${shake} 400ms ease-in-out` : 'none',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        {/* freeSolo: no "not found" box, which would cover the feedback above the field. */}
        <PlayerNameInput
          freeSolo
          options={names}
          value={value}
          onChange={(event, next) => setValue(next)}
          inputValue={inputValue}
          onInputChange={(event, next) => {
            setInputValue(next);
            if (next) setNotice('');
          }}
          label="Player name"
          placeholder="Who am I?"
        />
        <Button type="submit" variant="contained">
          Guess
        </Button>
      </Box>
    </BottomPanel>
  );
};

export default PlayerSearchBar;
