import { AiFillDislike, AiFillLike } from 'react-icons/ai';
import { FaComment } from 'react-icons/fa';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { usePostInteraction } from '@/lib/hooks/usePostInteraction';

interface BaseProps {
  userId: string;
  likes: number;
  dislikes: number;
  hasLiked: boolean;
  hasDisliked: boolean;
  comments: number;
  postId: string;
  onCommentClick: () => void;
}

type PostActionsProps = BaseProps &
  (
    | { showDetails: false; onPostSelect?: never }
    | { showDetails: true; onPostSelect: (postId: string) => void }
  );

const PostActions = ({
  userId,
  likes,
  dislikes,
  hasLiked,
  hasDisliked,
  comments,
  postId,
  onPostSelect,
  showDetails,
  onCommentClick,
}: PostActionsProps) => {
  const { likePost, dislikePost } = usePostInteraction(postId, userId);

  const handleLikeClick = () => {
    likePost();
  };

  const handleDislikeClick = () => {
    dislikePost();
  };

  return (
    <div className="w-full flex items-center justify-between gap-4 text-gray-400 mt-4 pt-3 border-t border-gray-700">
      <div className="flex items-center gap-4">
        <div
          className={cn('flex items-center gap-1 cursor-pointer', {
            'text-amber-400': hasLiked,
            'hover:text-amber-400': !hasLiked,
          })}
          onClick={handleLikeClick}
        >
          <AiFillLike />
          <span>{likes ?? 0}</span>
        </div>
        <div
          className={cn('flex items-center gap-1 cursor-pointer', {
            'text-amber-500': hasDisliked,
            'hover:text-amber-500': !hasDisliked,
          })}
          onClick={handleDislikeClick}
        >
          <AiFillDislike />
          <span>{dislikes ?? 0}</span>
        </div>
        <div
          className="flex items-center gap-1 hover:text-blue-400 cursor-pointer"
          onClick={onCommentClick}
        >
          <FaComment />
          <span>{comments ?? 0}</span>
        </div>
      </div>

      {showDetails && (
        <Button
          className="bg-blue-500 hover:bg-blue-700"
          onClick={() => onPostSelect(postId)}
        >
          View details
        </Button>
      )}
    </div>
  );
};

export default PostActions;
