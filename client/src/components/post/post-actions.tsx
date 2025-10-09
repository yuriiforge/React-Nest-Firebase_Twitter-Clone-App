import { AiFillDislike, AiFillLike } from 'react-icons/ai';
import { FaComment } from 'react-icons/fa';
import { Button } from '../ui/button';
import { interactionsService } from '@/services/interactions-service';
import { useMutation } from '@tanstack/react-query';
import { queryClient } from '@/config/query-client-config';
import { cn } from '@/lib/utils';

interface BaseProps {
  likes: number;
  dislikes: number;
  hasLiked: boolean;
  hasDisliked: boolean;
  comments: number;
  postId: string;
}

type PostActionsProps = BaseProps &
  (
    | { showDetails: false; onPostSelect?: never }
    | { showDetails: true; onPostSelect: (postId: string) => void }
  );

const PostActions = ({
  likes,
  dislikes,
  hasLiked,
  hasDisliked,
  comments,
  postId,
  onPostSelect,
  showDetails,
}: PostActionsProps) => {
  const { mutate: likePost, isPending: isLiking } = useMutation({
    mutationFn: () => interactionsService.likePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
      queryClient.invalidateQueries({ queryKey: ['all-posts'] });
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
    },
  });

  const { mutate: dislikePost, isPending: isDisliking } = useMutation({
    mutationFn: () => interactionsService.dislikePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const handleLikeClick = () => {
    if (isLiking || isDisliking) return;
    likePost();
  };

  const handleDislikeClick = () => {
    if (isLiking || isDisliking) return;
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
        <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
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
