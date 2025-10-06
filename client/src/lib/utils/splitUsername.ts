export const splitUsername = (username?: string) => {
  if (!username) return ['', ''];
  const names = username.trim().split(' ').filter(Boolean);
  const firstName = names[0] || '';
  const lastName = names.slice(1).join(' ') || '';
  return [firstName, lastName];
};
