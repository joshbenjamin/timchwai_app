import React, { useEffect, useState } from 'react';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import axiosInstance from '../axiosInstance';

// Side-panel segment showing when the player/career data was last updated.
// Renders nothing (no empty row) if the date is unknown or the API is unreachable.
const LastSync = () => {
  const [lastSync, setLastSync] = useState(null);

  useEffect(() => {
    let cancelled = false;
    axiosInstance
      .get('/last_sync')
      .then((res) => {
        if (!cancelled && res.data && res.data.last_sync) {
          setLastSync(new Date(res.data.last_sync));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!lastSync || isNaN(lastSync)) return null;

  return (
    <>
      <ListItem>
        <ListItemText
          primary={lastSync.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}
          secondary="Data last updated"
          secondaryTypographyProps={{ variant: 'caption' }}
        />
      </ListItem>
      <Divider />
    </>
  );
};

export default LastSync;
