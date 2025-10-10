import { useMutation, useQueryClient } from '@tanstack/react-query';
import { interactionsService } from '@/services/interactions-service';
import type { Post } from '@/types/post';
import { QUERY_KEYS } from '../constants/query-keys';

type Context = {
  previousPost: Post | undefined;
};

export const usePostInteraction = (postId: string, userId: string) => {
  const queryClient = useQueryClient();

  const commonMutationOptions = {
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: [QUERY_KEYS.SINGLE_POST, postId],
      });
      return {
        previousPost: queryClient.getQueryData<Post>([
          QUERY_KEYS.SINGLE_POST,
          postId,
        ]),
      };
    },
    onError: (_err: Error, _variables: void, context: Context | undefined) => {
      if (context?.previousPost) {
        queryClient.setQueryData(
          [QUERY_KEYS.SINGLE_POST, postId],
          context.previousPost
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.SINGLE_POST, postId],
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ALL_POSTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MY_POSTS] });
    },
  };

  const likeMutation = useMutation({
    mutationFn: () => interactionsService.likePost(postId),
    ...commonMutationOptions,
    onMutate: async () => {
      const context = await commonMutationOptions.onMutate();
      queryClient.setQueryData<Post | undefined>(
        [QUERY_KEYS.SINGLE_POST, postId],
        (oldPost) => {
          if (!oldPost) return;
          const hasLiked = oldPost.likedBy?.includes(userId);
          const hasDisliked = oldPost.dislikedBy?.includes(userId);
          return {
            ...oldPost,
            likes: hasLiked ? oldPost.likes - 1 : oldPost.likes + 1,
            dislikes: hasDisliked ? oldPost.dislikes - 1 : oldPost.dislikes,
            likedBy: hasLiked
              ? oldPost.likedBy.filter((id) => id !== userId)
              : [...(oldPost.likedBy || []), userId],
            dislikedBy: hasDisliked
              ? oldPost.dislikedBy.filter((id) => id !== userId)
              : oldPost.dislikedBy,
          };
        }
      );
      return context;
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: () => interactionsService.dislikePost(postId),
    ...commonMutationOptions,
    onMutate: async () => {
      const context = await commonMutationOptions.onMutate();
      queryClient.setQueryData<Post | undefined>(
        [QUERY_KEYS.SINGLE_POST, postId],
        (oldPost) => {
          if (!oldPost) return;
          const hasLiked = oldPost.likedBy?.includes(userId);
          const hasDisliked = oldPost.dislikedBy?.includes(userId);
          return {
            ...oldPost,
            dislikes: hasDisliked ? oldPost.dislikes - 1 : oldPost.dislikes + 1,
            likes: hasLiked ? oldPost.likes - 1 : oldPost.likes,
            dislikedBy: hasDisliked
              ? oldPost.dislikedBy.filter((id) => id !== userId)
              : [...(oldPost.dislikedBy || []), userId],
            likedBy: hasLiked
              ? oldPost.likedBy.filter((id) => id !== userId)
              : oldPost.likedBy,
          };
        }
      );
      return context;
    },
  });

  return {
    likePost: likeMutation.mutate,
    dislikePost: dislikeMutation.mutate,
    isLiking: likeMutation.isPending,
    isDisliking: dislikeMutation.isPending,
  };
};
