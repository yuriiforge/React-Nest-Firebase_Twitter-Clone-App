export interface Post {
  id: string;
  title: string;
  description: string;
  photoUrl?: string;
  likes: number;
  dislikes: number;
  comments: number;

  likedBy: string[];
  dislikedBy: string[];

  updatedAt: string;
}

export interface PostWithAuthor extends Post {
  userId: string;
  author: string;
  avatar: string;
}

export interface PostWithAuthorResponse {
  posts: PostWithAuthor[];
  page: number;
  hitsPerPage: number;
  totalHits: number;
  totalPages: number;
}
