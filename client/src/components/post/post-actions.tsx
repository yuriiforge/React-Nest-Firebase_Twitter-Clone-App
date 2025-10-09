import { AiFillDislike, AiFillLike } from 'react-icons/ai';
import { FaComment } from 'react-icons/fa';
import { Button } from '../ui/button';

interface BaseProps {
  likes: number;
  dislikes: number;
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
  comments,
  postId,
  onPostSelect,
  showDetails,
}: PostActionsProps) => {
  return (
    <div className="w-full flex items-center justify-between gap-4 text-gray-400 mt-4 pt-3 border-t border-gray-700">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
          <AiFillLike />
          <span>{likes ?? 0}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-amber-500 cursor-pointer">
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
