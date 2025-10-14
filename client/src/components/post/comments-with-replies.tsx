import type { PostCommentWithUser } from '@/types/post-comment';
import { useState } from 'react';
import { CommentItem } from './comment-item';
import { Button } from '../ui/button';

interface CommentWithRepliesProps {
  comment: PostCommentWithUser;
  replies: PostCommentWithUser[];
  currentUserId?: string;
  onUserSelect: (userId: string) => void;
  onReply: (data: { text: string; parentId: string }) => void;
  onEdit: (data: { text: string; commentId: string }) => void;
  onDelete: (commentId: string) => void;
}

const CommentWithReplies: React.FC<CommentWithRepliesProps> = ({
  comment,
  replies,
  currentUserId,
  onUserSelect,
  onReply,
  onEdit,
  onDelete,
}) => {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className="space-y-2">
      <CommentItem
        comment={comment}
        currentUserId={currentUserId}
        onUserSelect={onUserSelect}
        onReply={onReply}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      {replies.length > 0 && (
        <Button
          onClick={() => setShowReplies((prev) => !prev)}
          className="text-xs text-blue-400 hover:underline"
          variant="link"
        >
          {showReplies ? 'Hide replies' : `Show replies (${replies.length})`}
        </Button>
      )}

      {showReplies &&
        replies.map((reply) => (
          <div key={reply.id} className="ml-6">
            <CommentItem
              comment={reply}
              currentUserId={currentUserId}
              onUserSelect={onUserSelect}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        ))}
    </div>
  );
};

export default CommentWithReplies;
