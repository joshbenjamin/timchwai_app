import React from 'react';
import Badge from './Badge';
import SelectTile from './SelectTile';

const TeamCard = ({ team, onTeamClick, isSelected }) => (
  <SelectTile
    selected={isSelected}
    onClick={() => onTeamClick(team.id)}
    sx={{ justifyContent: 'flex-start', gap: 1, textAlign: 'left', lineHeight: 1.15 }}
  >
    <Badge team={team} size={32} />
    {team.name}
  </SelectTile>
);

export default TeamCard;
