import { queryClient } from '@/config/query-client-config';
import { commentsService } from '@/services/comments-service';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useUserStore } from '@/lib/store/user-store';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import type { PostCommentWithUser } from '@/types/post-comment';
import { ErrorMessage } from '../error-component';
import CommentForm from './comment-form';
import CommentWithReplies from './comments-with-replies';
import { useMemo } from 'react';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import Loader from '../loader';

interface Props {
  postId: string;
}

const CommentSection = ({ postId }: Props) => {
  const { user } = useUserStore();

  const navigate = useNavigate();
  const {
    data: comments,
    isLoading,
    error,
  } = useQuery({
    queryKey: [QUERY_KEYS.COMMENTS, postId],
    queryFn: () => commentsService.getCommentsForPost(postId),
  });

  const { mutate: addComment, isPending } = useMutation({
    mutationFn: (newComment: {
      text: string;
      postId: string;
      parentId?: string;
    }) =>
      commentsService.createComment(newComment.postId, {
        text: newComment.text,
        parentId: newComment.parentId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, postId],
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.POSTS, postId] });
    },
    onError: (error) => {
      console.error('Failed to post comment:', error);
    },
  });

  const handleReply = (data: { text: string; parentId: string }) => {
    addComment({ text: data.text, postId, parentId: data.parentId });
  };

  const onUserSelect = (userId: string) => {
    navigate(ROUTES.USER_PROFILE(userId));
  };

  const topLevelComments = useMemo(
    () => comments?.filter((c) => !c.parentId) || [],
    [comments]
  );

  const repliesMap = useMemo(() => {
    const map: Record<string, PostCommentWithUser[]> = {};
    comments?.forEach((c) => {
      if (c.parentId) {
        map[c.parentId] = map[c.parentId] || [];
        map[c.parentId].push(c);
      }
    });
    return map;
  }, [comments]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message="Failed to load comments."
        onRetry={() =>
          queryClient.invalidateQueries({ queryKey: ['comments', postId] })
        }
      />
    );
  }

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4 text-white">
        Comments ({comments?.length ?? 0})
      </h3>

      <CommentForm
        onSubmit={(text) => addComment({ text, postId })}
        isSubmitting={isPending}
        placeholder="Type your text ..."
      />

      {topLevelComments?.map((comment) => (
        <CommentWithReplies
          key={comment.id}
          comment={comment}
          replies={repliesMap?.[comment.id] || []}
          currentUserId={user?.id}
          onUserSelect={onUserSelect}
          onReply={handleReply}
        />
      ))}
    </div>
  );
};

export default CommentSection;
