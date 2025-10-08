export interface PostWithAuthor {
  id: string;
  title: string;
  description: string;
  likes: number;
  dislikes: number;
  comments: number;
  updatedAt: Date;

  author: string;
  avatar: string;
}
