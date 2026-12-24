// localStorage can be full or blocked; the game still works without it.
export const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback;
  }
};

export const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
};

export const removeKey = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    // nothing stored
  }
};

const STATS_KEY = 'timchwai_stats';

export const readStats = () => {
  const saved = readJson(STATS_KEY, {});
  return { streak: Number(saved.streak) || 0, best: Number(saved.best) || 0 };
};

export const recordResult = (won) => {
  const { streak, best } = readStats();
  const next = won
    ? { streak: streak + 1, best: Math.max(best, streak + 1) }
    : { streak: 0, best };
  writeJson(STATS_KEY, next);
  return next;
};
