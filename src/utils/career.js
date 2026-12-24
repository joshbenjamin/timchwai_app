const CLUB = 'SENIOR';
const COUNTRY = 'INTERNATIONAL';

const GROUPS = [
  { type: 'YOUTH', label: 'Youth' },
  { type: 'COLLEGE', label: 'College' },
  { type: CLUB, label: 'Clubs' },
  { type: COUNTRY, label: 'Country' },
  { type: 'MANAGER', label: 'Managed' },
];

export const groupCareers = (careers = []) =>
  GROUPS.map((group) => ({
    ...group,
    careers: careers.filter((career) => career.type === group.type),
  })).filter((group) => group.careers.length > 0);

const sum = (careers) =>
  careers.reduce(
    (total, { apps, goals }) => ({
      apps: total.apps + (apps || 0),
      goals: total.goals + (goals || 0),
    }),
    { apps: 0, goals: 0 }
  );

// Senior football only: youth and college spells rarely have figures.
export const careerTotals = (careers = []) => {
  const clubs = sum(careers.filter((career) => career.type === CLUB));
  const country = sum(careers.filter((career) => career.type === COUNTRY));
  return { clubs, country, all: sum([clubs, country]) };
};

export const formatYears = ({ from_year: from, to_year: to }) => {
  if (!from) return '';
  if (!to) return `${from}–now`;
  if (from === to) return `${from}`;
  return `${from}–${String(to).slice(-2)}`;
};

const sameSpell = (older, newer) => {
  if (
    older.type !== newer.type ||
    older.Team.name !== newer.Team.name ||
    Boolean(older.loan) !== Boolean(newer.loan)
  ) {
    return false;
  }
  // The start year was corrected later.
  const corrected =
    older.to_year === newer.to_year &&
    older.apps === newer.apps &&
    older.goals === newer.goals;
  // The spell was still open when first saved and has since ended.
  const ended =
    older.from_year === newer.from_year && !older.to_year && Boolean(newer.to_year) && newer.apps >= older.apps;
  return corrected || ended;
};

// A data sync can leave the old version of a spell beside the new one, which
// would count it twice. The row with the higher id is the more recent.
export const withoutStaleSpells = (careers = []) =>
  careers.filter((career) => !careers.some((other) => other.id > career.id && sameSpell(career, other)));
