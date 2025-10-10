import { queryClient } from '@/config/query-client-config';
import { commentsService } from '@/services/comments-service';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useUserStore } from '@/lib/store/user-store';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import { CommentItem } from './comment-item';
import type { PostCommentWithUser } from '@/types/post-comment';

interface Props {
  postId: string;
}

const CommentSection = ({ postId }: Props) => {
  const { user } = useUserStore();
  const [text, setText] = useState('');
  const [visibleReplies, setVisibleReplies] = useState<Record<string, boolean>>(
    {}
  );
  const navigate = useNavigate();
  const {
    data: comments,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['comments', postId],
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
      setText('');
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
    onError: (error) => {
      console.error('Failed to post comment:', error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addComment({ text, postId });
    }
  };

  const handleReply = (data: { text: string; parentId: string }) => {
    addComment({ text: data.text, postId, parentId: data.parentId });
  };

  const toggleReplies = (commentId: string) => {
    setVisibleReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const onUserSelect = (userId: string) => {
    navigate(ROUTES.USER_PROFILE(userId));
  };

  if (isLoading) {
    return <p className="text-gray-400">Loading comments...</p>;
  }

  if (error) {
    return <p className="text-red-500">Failed to load comments.</p>;
  }

  const topLevelComments = comments?.filter((c) => !c.parentId);
  const repliesMap = comments?.reduce((acc, c) => {
    if (c.parentId) {
      acc[c.parentId] = acc[c.parentId] || [];
      acc[c.parentId].push(c);
    }
    return acc;
  }, {} as Record<string, PostCommentWithUser[]>);

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4 text-white">
        Comments ({comments?.length ?? 0})
      </h3>

      {/* Comment submission form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
        <Textarea
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isPending}
        />
        <Button
          type="submit"
          disabled={isPending || !text.trim()}
          className="self-end bg-blue-500 hover:bg-blue-600"
        >
          {isPending ? 'Posting...' : 'Post Comment'}
        </Button>
      </form>

      {/* List of comments */}
      <div className="space-y-4">
        {topLevelComments?.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet.</p>
        ) : (
          topLevelComments?.map((comment) => (
            <div key={comment.id} className="space-y-2">
              {/* Top-level comment */}
              <CommentItem
                comment={comment}
                currentUserId={user?.id}
                onUserSelect={onUserSelect}
                onReply={handleReply}
              />

              {/* Replies to this comment */}
              {repliesMap && repliesMap[comment.id]?.length > 0 && (
                <Button
                  onClick={() => toggleReplies(comment.id)}
                  className="text-xs text-blue-400 hover:underline"
                  variant="link"
                >
                  {visibleReplies[comment.id]
                    ? 'Hide replies'
                    : `Show replies (${repliesMap[comment.id].length})`}
                </Button>
              )}

              {visibleReplies[comment.id] &&
                repliesMap &&
                repliesMap[comment.id]?.map((reply) => (
                  <div key={reply.id} className="ml-6">
                    <CommentItem
                      comment={reply}
                      currentUserId={user?.id}
                      onUserSelect={onUserSelect}
                      onReply={handleReply}
                    />
                  </div>
                ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
