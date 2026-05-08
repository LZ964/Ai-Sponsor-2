export const calculateLevel = (xp: number) => Math.floor(Math.sqrt(xp / 100)) + 1;
export const getProgress = (xp: number) => {
  const level = calculateLevel(xp);
  const currentLevelThreshold = Math.pow(level - 1, 2) * 100;
  const nextLevelThreshold = Math.pow(level, 2) * 100;
  return ((xp - currentLevelThreshold) / (nextLevelThreshold - currentLevelThreshold)) * 100;
};
