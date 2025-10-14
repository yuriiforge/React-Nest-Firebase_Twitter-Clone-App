import { queryClient } from '@/config/query-client-config';
import { useUserStore } from '@/lib/store/user-store';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import type { PostCommentWithUser } from '@/types/post-comment';
import { ErrorMessage } from '../error-component';
import CommentForm from './comment-form';
import CommentWithReplies from './comments-with-replies';
import { useMemo } from 'react';
import Loader from '../loader';
import { useComments } from '@/lib/hooks/useComments';

interface Props {
  postId: string;
}

const CommentSection = ({ postId }: Props) => {
  const { user } = useUserStore();

  const navigate = useNavigate();

  const {
    comments,
    isLoading,
    error,
    createComment,
    updateComment,
    deleteComment,
  } = useComments(postId);

  const handleReply = (data: { text: string; parentId: string }) => {
    createComment.mutate({ text: data.text, parentId: data.parentId });
  };

  const handleUpdate = (data: { commentId: string; text: string }) => {
    updateComment.mutate({ commentId: data.commentId, text: data.text });
  };

  const handleDelete = (commentId: string) => {
    deleteComment.mutate(commentId);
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
        onSubmit={(text) => createComment.mutate({ text })}
        isSubmitting={isLoading}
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
          onEdit={handleUpdate}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default CommentSection;
