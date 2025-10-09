import { useMutation, useQueryClient } from '@tanstack/react-query';
import { interactionsService } from '@/services/interactions-service';
import type { Post } from '@/types/post';

type Context = {
  previousPost: Post | undefined;
};

export const usePostInteraction = (postId: string, userId: string) => {
  const queryClient = useQueryClient();

  const commonMutationOptions = {
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['post', postId] });
      return { previousPost: queryClient.getQueryData<Post>(['post', postId]) };
    },
    onError: (_err: Error, _variables: void, context: Context | undefined) => {
      if (context?.previousPost) {
        queryClient.setQueryData(['post', postId], context.previousPost);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
      queryClient.invalidateQueries({ queryKey: ['all-posts'] });
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
    },
  };

  const likeMutation = useMutation({
    mutationFn: () => interactionsService.likePost(postId),
    ...commonMutationOptions,
    onMutate: async () => {
      const context = await commonMutationOptions.onMutate();
      queryClient.setQueryData<Post | undefined>(
        ['post', postId],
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
        ['post', postId],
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
