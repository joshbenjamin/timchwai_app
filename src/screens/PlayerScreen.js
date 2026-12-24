import React, { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Page from '../components/Page';
import RoundView from '../components/RoundView';
import useRound from '../hooks/useRound';

// A shared link to one player. It never counts towards the streak, because the
// page can also be reached by searching for the answer.
const PlayerScreen = () => {
  const { playerId } = useParams();
  const navigate = useNavigate();
  const round = useRound({ ranked: false });
  const { start } = round;

  const load = useCallback(() => start('/player', { playerId }), [start, playerId]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Page>
      <RoundView round={round} ranked={false} onRetry={load} onNext={() => navigate('/')} nextLabel="Play a random player" />
    </Page>
  );
};

export default PlayerScreen;
