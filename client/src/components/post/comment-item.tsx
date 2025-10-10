import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';
import type { PostCommentWithUser } from '@/types/post-comment';

interface CommentItemProps {
  comment: PostCommentWithUser;
  currentUserId?: string;
  onUserSelect: (userId: string) => void;
}

export const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  currentUserId,
  onUserSelect,
}) => {
  const isCurrentUser = comment.userId === currentUserId;

  return (
    <div className="bg-gray-700 p-3 rounded-lg text-white">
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
      <p className="text-gray-300 whitespace-pre-wrap">{comment.text}</p>
    </div>
  );
};
