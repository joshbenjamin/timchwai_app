import { useEffect, useState } from 'react';
import PlayersContext from './PlayerContext';
import axiosInstance from '../axiosInstance';
import { readJson, writeJson } from '../utils/storage';

const PLAYERS_KEY = 'players';
const FETCHED_KEY = 'players_fetched_at';
const MAX_AGE = 24 * 60 * 60 * 1000;

const PlayerProvider = ({ children }) => {
  const [players, setPlayers] = useState(() => readJson(PLAYERS_KEY, []));

  // Show the saved list straight away and refresh it once a day.
  useEffect(() => {
    const isFresh = Date.now() - Number(readJson(FETCHED_KEY, 0)) < MAX_AGE;
    if (isFresh && readJson(PLAYERS_KEY, []).length > 0) return;

    axiosInstance
      .get('/players')
      .then(({ data }) => {
        setPlayers(data);
        if (writeJson(PLAYERS_KEY, data)) writeJson(FETCHED_KEY, Date.now());
      })
      .catch((error) => console.error('Could not load the player list:', error.message));
  }, []);

  return <PlayersContext.Provider value={players}>{children}</PlayersContext.Provider>;
};

export default PlayerProvider;
