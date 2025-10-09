import type { Post } from '@/types/post';
import { useUserStore } from '../store/user-store';

export const useLikes = (post: Post) => {
  const { user } = useUserStore();

  if (!post || !user) {
    return { hasLiked: false, hasDisliked: false };
  }

  const hasLiked = post.likedBy?.includes(user.id) ?? false;
  const hasDisliked = post.dislikedBy?.includes(user.id) ?? false;

  return { hasLiked, hasDisliked, userId: user.id };
};
