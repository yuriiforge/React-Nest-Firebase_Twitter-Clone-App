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

export interface PostWithAuthor {
  id: string;
  userId: string;
  title: string;
  description: string;
  avatar: string;
  author: string;
  likes: number;
  dislikes: number;
  comments: number;

  likedBy: string[];
  dislikedBy: string[];

  updatedAt: string;
}
