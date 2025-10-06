export const ROUTES = {
  BASE: '/',

  LOGIN: '/login',
  REGISTER: '/register',

  FEED: '/feed',
  PROFILE_PATTERN: '/profile/:uid',
  PROFILE_DYNAMIC: (uid: string) => `/profile/${uid}`,
} as const;
