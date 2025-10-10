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

interface Props {
  postId: string;
}

const CommentSection = ({ postId }: Props) => {
  const { user } = useUserStore();
  const [text, setText] = useState('');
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
    mutationFn: (newComment: { text: string; postId: string }) =>
      commentsService.createComment(postId, newComment),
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

  const onUserSelect = (userId: string) => {
    navigate(ROUTES.USER_PROFILE(userId));
  };

  if (isLoading) {
    return <p className="text-gray-400">Loading comments...</p>;
  }

  if (error) {
    return <p className="text-red-500">Failed to load comments.</p>;
  }

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4 text-white">
        Comments ({comments?.length})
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
      <div className="space-y-4 ">
        {isLoading ? (
          <p className="text-gray-400">Loading comments...</p>
        ) : comments?.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet.</p>
        ) : (
          comments?.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUserId={user?.id}
              onUserSelect={onUserSelect}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
