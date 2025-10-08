export const API_ROUTES = {
  AUTH: '/auth',

  USER_PROFILE: '/users',

  POSTS: '/posts',
  MY_POSTS: '/posts/me',
  POSTS_WITH_ID: (postId: string) => `/posts/${postId}`,
} as const;
