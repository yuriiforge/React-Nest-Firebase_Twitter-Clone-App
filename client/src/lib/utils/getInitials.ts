export const getInitialsFromUsername = (username?: string) => {
  if (!username) return '';
  const names = username.split(' ');
  const firstInitial = names[0]?.[0] ?? '';
  const lastInitial = names[1]?.[0] ?? '';
  return (firstInitial + lastInitial).toUpperCase();
};
