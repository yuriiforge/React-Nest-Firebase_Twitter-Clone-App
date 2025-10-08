export interface Post {
  id: string;
  title: string;
  description: string;
  photoUrl?: string;

  updatedAt: string;
}

export interface PostWithAuthor {
  id: string;
  title: string;
  description: string;
  avatar: string;
  author: string;
  likes: number;
  dislikes: number;
  comments: number;

  updatedAt: string;
}
