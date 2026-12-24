import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axiosInstance from '../axiosInstance';
import BottomPanel from '../components/BottomPanel';
import LeagueCard from '../components/LeagueCard';
import LeagueSeasonCard from '../components/LeagueSeasonCard';
import LoadingAnimation from '../components/LoadingAnimation/LoadingAnimation';
import Page from '../components/Page';
import RoundView from '../components/RoundView';
import SelectTile from '../components/SelectTile';
import TeamCard from '../components/TeamCard';
import useRound from '../hooks/useRound';
import { readJson } from '../utils/storage';

const ROUND_KEY = 'timchwai_round_filter';

// In the database but not offered here, until continental and global cups are added.
const HIDDEN_LEAGUES = ['UEFA European Championship'];

const toggle = (ids, id) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]);

// Picking nothing means "any", so a league alone is enough to play.
const pickedOrAll = (items, picked) => {
  const ids = items.map((item) => item.id);
  const valid = ids.filter((id) => picked.includes(id));
  return valid.length > 0 ? valid : ids;
};

// Loads a list for a set of ids; the result of an outdated request is ignored.
const useList = (path, param, ids) => {
  const key = ids.join(',');
  const [list, setList] = useState({ key: '', items: [], failed: false });

  useEffect(() => {
    if (!key) return undefined;
    let cancelled = false;
    axiosInstance
      .get(path, { params: { [param]: key } })
      .then(({ data }) => !cancelled && setList({ key, items: data, failed: false }))
      .catch(() => !cancelled && setList({ key, items: [], failed: true }));
    return () => {
      cancelled = true;
    };
  }, [path, param, key]);

  const current = key !== '' && list.key === key;
  return { items: key ? list.items : [], ready: current && !list.failed, failed: current && list.failed };
};

const Section = ({ title, children }) => (
  <Box component="section" sx={{ mt: 3 }}>
    <Typography variant="h2" sx={{ mb: 1.25 }}>{title}</Typography>
    {children}
  </Box>
);

const TIMCHWAISCREEN = () => {
  const [leagues, setLeagues] = useState([]);
  const [leaguesFailed, setLeaguesFailed] = useState(false);
  const [leagueIds, setLeagueIds] = useState([]);
  const [pickedSeasons, setPickedSeasons] = useState([]);
  const [pickedTeams, setPickedTeams] = useState([]);
  // An unfinished round carries on where it was left.
  const [choosing, setChoosing] = useState(() => !readJson(ROUND_KEY, null));

  const round = useRound({ saveKey: ROUND_KEY });
  const { start } = round;

  const seasons = useList('/league_seasons', 'leagueIds', leagueIds);
  const seasonIds = useMemo(() => pickedOrAll(seasons.items, pickedSeasons), [seasons.items, pickedSeasons]);
  const teams = useList('/teams_in_seasons', 'leagueSeasonIds', seasonIds);
  const teamIds = pickedOrAll(teams.items, pickedTeams);
  const ready = seasons.ready && teams.ready && teamIds.length > 0;
  const failed = seasons.failed || teams.failed;

  const fetchLeagues = useCallback(() => {
    setLeaguesFailed(false);
    axiosInstance
      .get('/leagues_with_seasons')
      .then(({ data }) => setLeagues(data.filter((league) => !HIDDEN_LEAGUES.includes(league.name))))
      .catch(() => setLeaguesFailed(true));
  }, []);

  useEffect(() => {
    fetchLeagues();
  }, [fetchLeagues]);

  const play = useCallback(() => {
    setChoosing(false);
    window.scrollTo(0, 0);
    start('/player_in_team_seasons', { leagueSeasonIds: seasonIds.join(','), teamIds: teamIds.join(',') });
  }, [start, seasonIds, teamIds]);

  useEffect(() => {
    if (readJson(ROUND_KEY, null)) start('/player_in_team_seasons');
  }, [start]);

  const changeFilters = () => {
    setChoosing(true);
    window.scrollTo(0, 0);
  };

  if (!choosing) {
    return (
      <Page>
        <RoundView
          round={round}
          onRetry={play}
          onNext={ready ? play : changeFilters}
          secondary={<Button variant="text" color="inherit" onClick={changeFilters}>Change leagues and teams</Button>}
        />
      </Page>
    );
  }

  const seasonsByLeague = leagues
    .filter((league) => leagueIds.includes(league.id))
    .map((league) => ({ league, items: seasons.items.filter((season) => season.League.name === league.name) }))
    .filter(({ items }) => items.length > 0);
  const anySeason = !seasons.items.some((season) => pickedSeasons.includes(season.id));
  const anyTeam = !teams.items.some((team) => pickedTeams.includes(team.id));

  return (
    <Page>
      <Box component="main" sx={{ flex: 1, width: '100%', maxWidth: 960, mx: 'auto', px: 2, pb: 4 }}>
        <Typography variant="h1" sx={{ mt: 1.5, fontSize: '2.75rem' }}>Choose your leagues</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
          Pick one or more, then play. Narrow it by season or team if you like.
        </Typography>

        {leaguesFailed && (
          <Box role="alert" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
            <Typography>Couldn’t load the leagues.</Typography>
            <Button variant="contained" onClick={fetchLeagues}>Try again</Button>
          </Box>
        )}
        {leagues.length === 0 && !leaguesFailed && <LoadingAnimation />}

        <Box sx={{ display: 'grid', gap: 1.25, gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))' } }}>
          {leagues.map((league) => (
            <LeagueCard
              key={league.id}
              league={league}
              isSelected={leagueIds.includes(league.id)}
              onLeagueClick={(id) => setLeagueIds(toggle(leagueIds, id))}
            />
          ))}
        </Box>

        {seasonsByLeague.length > 0 && (
          <Section title="Seasons">
            <SelectTile selected={anySeason} onClick={() => setPickedSeasons([])}>Any season</SelectTile>
            {seasonsByLeague.map(({ league, items }) => (
              <Box key={league.id} sx={{ mt: 1.5 }}>
                <Typography color="text.secondary" sx={{ mb: 0.75 }}>{league.name}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {items.map((season) => (
                    <LeagueSeasonCard
                      key={season.id}
                      leagueSeason={season}
                      isSelected={pickedSeasons.includes(season.id)}
                      onLeagueSeasonClick={(id) => setPickedSeasons(toggle(pickedSeasons, id))}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Section>
        )}

        {seasons.items.length > 0 && teams.items.length > 0 && (
          <Section title="Teams">
            <SelectTile selected={anyTeam} onClick={() => setPickedTeams([])}>Any team</SelectTile>
            <Box sx={{ mt: 1.5, display: 'grid', gap: 1, gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))' }}>
              {teams.items.map((team) => (
                <TeamCard
                  key={team.id}
                  team={team}
                  isSelected={pickedTeams.includes(team.id)}
                  onTeamClick={(id) => setPickedTeams(toggle(pickedTeams, id))}
                />
              ))}
            </Box>
          </Section>
        )}
      </Box>

      <BottomPanel>
        {failed && (
          <Typography role="alert" sx={{ fontWeight: 600, color: 'primary.main' }}>
            Couldn’t load the seasons or teams. Change your selection to try again.
          </Typography>
        )}
        <Button variant="contained" disabled={!ready} onClick={play}>
          {leagueIds.length === 0 ? 'Pick a league to play' : 'Find a player'}
        </Button>
      </BottomPanel>
    </Page>
  );
};

export default TIMCHWAISCREEN;
