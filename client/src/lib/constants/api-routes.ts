export const API_ROUTES = {
  AUTH: '/auth',

  USERS: '/users',
  MY_PROFILE: '/users/me',
  USER_PROFILE: (userId: string) => `/users/${userId}`,
  USER_PROFILE_WITH_POSTS: (userId: string) => `/users/${userId}/posts`,

  POSTS: '/posts',
  MY_POSTS: '/posts/me',
  POSTS_WITH_ID: (postId: string) => `/posts/${postId}`,
  POSTS_WITH_ID_WITH_AUTHOR: (postId: string) => `/posts/${postId}/with-author`,
  POST_WITH_ID_LIKE: (postId: string) => `/posts/${postId}/like`,
  POST_WITH_ID_DISLIKE: (postId: string) => `/posts/${postId}/dislike`,

  COMMENTS: '/comments',
  COMMENT_ID: (commentId: string) => `/comments/${commentId}`,
  POST_COMMENTS: (postId: string) => `/posts/${postId}/comments`,
} as const;
