import React, { useEffect } from 'react';
import Page from '../components/Page';
import RoundView from '../components/RoundView';
import useRound from '../hooks/useRound';

const RandomScreen = () => {
  const round = useRound({ saveKey: 'timchwai_round_random' });
  const { start } = round;

  useEffect(() => {
    start('/random_player');
  }, [start]);

  const next = () => start('/random_player');

  return (
    <Page>
      <RoundView round={round} onRetry={next} onNext={next} />
    </Page>
  );
};

export default RandomScreen;
