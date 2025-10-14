import { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';
import type { PostCommentWithUser } from '@/types/post-comment';
import CommentForm from './comment-form';

interface CommentItemProps {
  comment: PostCommentWithUser;
  currentUserId?: string;
  onUserSelect: (userId: string) => void;
  onReply: (data: { text: string; parentId: string }) => void;
  onEdit: (data: { text: string; commentId: string }) => void;
  onDelete: (commentId: string) => void;
}

export const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  currentUserId,
  onUserSelect,
  onReply,
  onEdit,
  onDelete,
}) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);

  const isCurrentUser = comment.userId === currentUserId;

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    onReply({ text: replyText, parentId: comment.id });
    setReplyText('');
    setShowReplyBox(false);
  };

  return (
    <div className="bg-gray-700 p-3 rounded-lg text-white m-3">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={comment.user.photoURL || '/default.jpg'}
          alt="Author image"
          className="w-8 h-8 rounded-full object-cover cursor-pointer"
          onClick={() => onUserSelect(comment.userId)}
        />
        <div>
          <p className="font-semibold text-sm">
            {comment.user.firstName} {comment.user.lastName}
            {isCurrentUser && ' (me)'}
          </p>
          <p className="text-xs text-gray-400">
            {formatTimeAgo(comment.updatedAt)}
          </p>
        </div>
      </div>

      {!isEditing ? (
        <p className="text-gray-300 whitespace-pre-wrap mb-2">{comment.text}</p>
      ) : (
        <CommentForm
          placeholder="Edit your comment..."
          isSubmitting={false}
          defaultValue={editText}
          onSubmit={(text) => {
            onEdit({ text, commentId: comment.id });
            setIsEditing(false);
            setEditText(text);
          }}
        />
      )}

      <div className="flex justify-between">
        {!comment.parentId && (
          <Button
            onClick={() => setShowReplyBox((prev) => !prev)}
            className="text-xs text-blue-400 hover:underline"
            variant="link"
          >
            {showReplyBox ? 'Cancel' : 'Reply'}
          </Button>
        )}
        <div className="flex gap-2">
          {isCurrentUser && !isEditing && (
            <>
              <Button
                onClick={() => setIsEditing(true)}
                variant="link"
                className="text-xs text-yellow-400 hover:underline"
              >
                Edit
              </Button>
              <Button
                onClick={() => onDelete(comment.id)}
                variant="link"
                className="text-xs text-red-400 hover:underline"
              >
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      {showReplyBox && (
        <form onSubmit={handleReplySubmit} className="mt-2">
          <Textarea
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <Button
            type="submit"
            className="mt-1 bg-blue-500 hover:bg-blue-600"
            disabled={!replyText.trim()}
          >
            Reply
          </Button>
        </form>
      )}
    </div>
  );
};
