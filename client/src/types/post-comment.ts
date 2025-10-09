export interface PostComment {
  id: string;
  userId: string;
  postId: string;
  parentId: string;

  text: string;

  updatedAt: Date;
}
