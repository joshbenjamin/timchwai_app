import React, { useContext, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import BarChartIcon from '@mui/icons-material/BarChart';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import LastSync from './LastSync';
import PlayerContext from './PlayerContext';
import PlayerNameInput from './PlayerNameInput';
import { ColorModeContext } from './ThemeModeProvider';
import { displayFont } from '../theme';
import { readStats } from '../utils/storage';

const MODES = [
  { to: '/', label: 'Random player' },
  { to: '/filter', label: 'Choose leagues and teams' },
];

const PlayerSearch = ({ onDone }) => {
  const players = useContext(PlayerContext);
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');

  const options = useMemo(
    () =>
      players.map(({ id, name_basic, birth_date }) => ({
        id,
        label: birth_date ? `${name_basic} (born ${new Date(birth_date).getUTCFullYear()})` : name_basic,
      })),
    [players]
  );

  return (
    <PlayerNameInput
      options={options}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(a, b) => a.id === b.id}
      renderOption={(props, option) => <li {...props} key={option.id}>{option.label}</li>}
      inputValue={inputValue}
      onInputChange={(event, next) => setInputValue(next)}
      onChange={(event, option) => {
        if (!option) return;
        onDone();
        navigate(`/player/${option.id}`);
      }}
      label="Find a player"
      placeholder="Find a player"
      placement="bottom"
    />
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const { mode, toggleMode } = useContext(ColorModeContext);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Box
        component="header"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, pt: 0.5, flex: 'none' }}
      >
        <IconButton color="inherit" aria-label="Menu" onClick={() => setMenuOpen(true)} sx={{ width: 44, height: 44 }}>
          <MenuIcon />
        </IconButton>
        <Box
          component={Link}
          to="/"
          sx={{ fontFamily: displayFont, fontWeight: 700, fontSize: '1.75rem', letterSpacing: '0.5px', color: 'inherit', textDecoration: 'none' }}
        >
          TIMCHWAI
        </Box>
        <IconButton color="inherit" aria-label="Your stats" onClick={() => setStats(readStats())} sx={{ width: 44, height: 44 }}>
          <BarChartIcon />
        </IconButton>
      </Box>

      <Drawer anchor="left" open={menuOpen} onClose={closeMenu}>
        <Box component="nav" aria-label="Main" sx={{ width: 300, maxWidth: '85vw', p: 2 }}>
          <Typography sx={{ mb: 2, fontWeight: 600 }}>This Is My Career History, Who Am I?</Typography>
          <PlayerSearch onDone={closeMenu} />
          <List sx={{ mt: 1 }}>
            {MODES.map(({ to, label }) => (
              <ListItemButton key={to} component={Link} to={to} selected={pathname === to} onClick={closeMenu} sx={{ borderRadius: 1, minHeight: 48 }}>
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
            <Divider sx={{ my: 1 }} />
            <ListItemButton onClick={toggleMode} sx={{ borderRadius: 1, minHeight: 48 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>{mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}</ListItemIcon>
              <ListItemText primary={mode === 'dark' ? 'Day mode' : 'Night mode'} />
            </ListItemButton>
            <LastSync />
          </List>
        </Box>
      </Drawer>

      <Dialog open={stats !== null} onClose={() => setStats(null)} aria-labelledby="stats-title" fullWidth maxWidth="xs">
        {stats && (
          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography id="stats-title" variant="h2">Your stats</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {[['Current streak', stats.streak], ['Best streak', stats.best]].map(([label, value]) => (
                <Box key={label}>
                  <Box sx={{ fontFamily: displayFont, fontWeight: 700, fontSize: '3.25rem', lineHeight: 1, color: 'primary.main' }}>{value}</Box>
                  <Typography color="text.secondary">{label}</Typography>
                </Box>
              ))}
            </Box>
            <Typography color="text.secondary">Giving up or running out of guesses ends your streak.</Typography>
            <Button variant="outlined" color="secondary" onClick={() => setStats(null)}>Close</Button>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default Navbar;
