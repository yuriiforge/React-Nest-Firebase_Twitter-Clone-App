export const ROUTES = {
  BASE: '/',

  LOGIN: '/login',
  REGISTER: '/register',

  FEED: '/feed',
  PROFILE_PATTERN: '/profile/:uid',
  PROFILE_DYNAMIC: (uid: string) => `/profile/${uid}`,

  POST_DETAILS: (postId: string) => `/posts/${postId}`,
  POST_DETAILS_PATTERN: '/posts/:id',
  USER_PROFILE: (userId: string) => `/users/${userId}`,
  USER_PROFILE_PATTERN: '/users/:id',
} as const;
