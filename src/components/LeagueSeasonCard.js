import React from 'react';
import SelectTile from './SelectTile';

const LeagueSeasonCard = ({ leagueSeason, onLeagueSeasonClick, isSelected }) => {
  const { id, from_year: from, to_year: to } = leagueSeason;
  return (
    <SelectTile selected={isSelected} onClick={() => onLeagueSeasonClick(id)}>
      {from === to ? from : `${from}–${String(to).slice(-2)}`}
    </SelectTile>
  );
};

export default LeagueSeasonCard;
