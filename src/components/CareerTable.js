import React from 'react';
import Box from '@mui/material/Box';
import Badge from './Badge';
import { formatYears, groupCareers } from '../utils/career';

const cell = { p: 0, fontWeight: 400, textAlign: 'left', borderTop: '1px solid', borderColor: 'divider' };
const number = { ...cell, textAlign: 'right', fontVariantNumeric: 'tabular-nums' };
const head = { p: 0, pb: 0.5, pt: 1, fontSize: '0.8125rem', fontWeight: 400, color: 'text.secondary', textAlign: 'left' };

const figure = (value) => (value === null || value === undefined ? '–' : value);

const CareerTable = ({ careers }) => {
  const groups = groupCareers(careers);
  const mostApps = Math.max(1, ...groups.flatMap((g) => g.careers.map((c) => c.apps || 0)));

  return groups.map(({ type, label, careers: rows }) => (
    <Box
      key={type}
      component="table"
      sx={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: 0 }}
    >
      <thead>
        <tr>
          <Box component="th" scope="col" sx={{ ...head, width: 78, color: 'text.primary', fontWeight: 600 }}>
            {label}
          </Box>
          <Box component="th" scope="col" sx={head} aria-label="Team" />
          <Box component="th" scope="col" sx={{ ...head, width: 44, textAlign: 'right' }}>Apps</Box>
          <Box component="th" scope="col" sx={{ ...head, width: 38, textAlign: 'right' }}>
            <abbr title="Goals" style={{ textDecoration: 'none' }}>Gls</abbr>
          </Box>
        </tr>
      </thead>
      <tbody>
        {rows.map((career) => (
          <tr key={career.id}>
            <Box component="td" sx={{ ...cell, height: 51, fontSize: '0.875rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>
              {formatYears(career)}
            </Box>
            <Box component="th" scope="row" sx={cell}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.75 }}>
                <Badge team={career.Team} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ fontWeight: 600, lineHeight: 1.15, overflowWrap: 'anywhere' }}>
                    {career.Team.name}
                    {career.loan && (
                      <Box component="span" sx={{ fontWeight: 400, fontSize: '0.875rem', color: 'text.secondary' }}> on loan</Box>
                    )}
                  </Box>
                  {career.apps > 0 && (
                    <Box
                      aria-hidden="true"
                      sx={{
                        height: 4,
                        mt: '5px',
                        minWidth: 4,
                        width: `${(career.apps / mostApps) * 100}%`,
                        bgcolor: 'primary.main',
                      }}
                    />
                  )}
                </Box>
              </Box>
            </Box>
            <Box component="td" sx={{ ...number, fontWeight: 600 }}>{figure(career.apps)}</Box>
            <Box component="td" sx={{ ...number, color: 'text.secondary' }}>{figure(career.goals)}</Box>
          </tr>
        ))}
      </tbody>
    </Box>
  ));
};

export default CareerTable;
