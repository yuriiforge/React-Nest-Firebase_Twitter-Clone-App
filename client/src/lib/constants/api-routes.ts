export const API_ROUTES = {
  AUTH: '/auth',

  MY_PROFILE: '/users/me',
  USER_PROFILE: (userId: string) => `/users/${userId}`,
  USER_PROFILE_WITH_POSTS: (userId: string) => `/users/${userId}/posts`,

  POSTS: '/posts',
  MY_POSTS: '/posts/me',
  POSTS_WITH_ID: (postId: string) => `/posts/${postId}`,
  POSTS_WITH_ID_WITH_AUTHOR: (postId: string) => `/posts/${postId}/with-author`,
} as const;
