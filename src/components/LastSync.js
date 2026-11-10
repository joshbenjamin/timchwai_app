import React, { useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import axiosInstance from '../axiosInstance';

// Shows when the player/career data was last synced. Renders nothing if unknown.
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
    <Typography variant="caption" component="div" align="center" sx={{ opacity: 0.8 }}>
      Data last updated {lastSync.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}
    </Typography>
  );
};

export default LastSync;
