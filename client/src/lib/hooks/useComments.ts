import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { commentsService } from '@/services/comments-service';
import { QUERY_KEYS } from '@/lib/constants/query-keys';

export const useComments = (postId: string) => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.COMMENTS, postId],
    queryFn: () => commentsService.getCommentsForPost(postId),
  });

  const createComment = useMutation({
    mutationFn: (newComment: { text: string; parentId?: string }) =>
      commentsService.createComment(postId, {
        text: newComment.text,
        parentId: newComment.parentId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, postId],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.ALL_POSTS],
      });
    },
  });

  const updateComment = useMutation({
    mutationFn: ({ commentId, text }: { commentId: string; text: string }) =>
      commentsService.updateComment(commentId, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, postId],
      });
    },
  });

  const deleteComment = useMutation({
    mutationFn: (commentId: string) => commentsService.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, postId],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.ALL_POSTS],
      });
    },
  });

  return {
    comments: data,
    isLoading,
    error,
    createComment,
    updateComment,
    deleteComment,
  };
};
