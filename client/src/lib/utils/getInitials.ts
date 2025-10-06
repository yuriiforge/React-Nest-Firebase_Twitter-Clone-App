export const getInitialsFromUsername = (username?: string) => {
  if (!username) return '';
  const names = username.trim().split(' ').filter(Boolean);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0][0].toUpperCase();

  const firstInitial = names[0][0];
  const lastInitial = names[names.length - 1][0];
  return (firstInitial + lastInitial).toUpperCase();
};
