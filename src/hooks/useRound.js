import { useCallback, useEffect, useRef, useState } from 'react';
import axiosInstance from '../axiosInstance';
import { withoutStaleSpells } from '../utils/career';
import { readJson, readStats, recordResult, removeKey, writeJson } from '../utils/storage';

export const MAX_GUESSES = 6;

const REQUEST_TIMEOUT = 15000;

export const sameName = (a, b) =>
  (a || '').trim().localeCompare((b || '').trim(), undefined, { sensitivity: 'base' }) === 0;

const get = async (path, params) => {
  const { data } = await axiosInstance.get(path, { params, timeout: REQUEST_TIMEOUT });
  return data;
};

// One round of the game.
// status: 'loading' | 'playing' | 'correct' | 'lost' | 'gaveUp' | 'error'
// saveKey: keeps an unfinished round across reloads, so reloading cannot dodge a player.
// ranked: whether the result counts towards the streak.
const useRound = ({ saveKey = null, ranked = true } = {}) => {
  const [player, setPlayer] = useState(null);
  const [guesses, setGuesses] = useState([]);
  const [status, setStatus] = useState('loading');
  const [stats, setStats] = useState(readStats);
  const latestRequest = useRef(0);

  useEffect(
    () => () => {
      latestRequest.current += 1;
    },
    []
  );

  const start = useCallback(
    async (path, params) => {
      const request = ++latestRequest.current;
      const isStale = () => request !== latestRequest.current;
      setStatus('loading');
      setPlayer(null);
      setGuesses([]);

      try {
        const saved = saveKey ? readJson(saveKey, null) : null;
        let next = null;
        let previousGuesses = [];

        if (saved && saved.id) {
          try {
            next = await get('/player', { playerId: saved.id });
            previousGuesses = saved.guesses || [];
          } catch (error) {
            // The saved player is gone; anything else is a connection problem.
            if (!error.response || error.response.status !== 404) throw error;
          }
        }
        if (!next) next = await get(path, params);
        if (isStale()) return;

        if (saveKey) writeJson(saveKey, { id: next.id, guesses: previousGuesses });
        setPlayer({ ...next, Careers: withoutStaleSpells(next.Careers) });
        setGuesses(previousGuesses);
        setStatus('playing');
      } catch (error) {
        if (isStale()) return;
        console.error('Could not load a player:', error.message);
        setStatus('error');
      }
    },
    [saveKey]
  );

  const finish = (result) => {
    if (saveKey) removeKey(saveKey);
    if (ranked) setStats(recordResult(result === 'correct'));
    setStatus(result);
    window.scrollTo(0, 0);
  };

  const guess = (name) => {
    const next = [...guesses, name];
    setGuesses(next);
    if (sameName(name, player.name_basic)) {
      finish('correct');
    } else if (next.length >= MAX_GUESSES) {
      finish('lost');
    } else if (saveKey) {
      writeJson(saveKey, { id: player.id, guesses: next });
    }
  };

  return { player, guesses, status, stats, start, guess, giveUp: () => finish('gaveUp') };
};

export default useRound;
